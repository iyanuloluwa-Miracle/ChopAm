/**
 * One-time / idempotent migration from Neon PostgreSQL → MongoDB Atlas.
 *
 * Usage:
 *   npx tsx --env-file=.env scripts/migrate-to-mongodb.ts
 *
 * Requires:
 *   MONGODB_URI
 *   MONGODB_DB_NAME (optional, defaults to chopam_local)
 *   DATABASE_URL (Postgres/Neon source — only needed if you have existing rows)
 *
 * Safety:
 *   - Writes a JSON backup under ./backups before inserting
 *   - Upserts by normalised email (safe to re-run)
 *   - Does not drop or modify the Postgres database
 *   - Does not invent consent when the source row has no consent signal
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { MongoClient } from 'mongodb'

type SourceRow = {
  email: string
  signupSource?: string | null
  consentGiven?: boolean | null
  consentTimestamp?: Date | string | null
  createdAt?: Date | string | null
  updatedAt?: Date | string | null
}

const mongoUri = process.env.MONGODB_URI?.trim()
const dbName = process.env.MONGODB_DB_NAME?.trim() || 'chopam_local'
const databaseUrl = process.env.DATABASE_URL?.trim()

if (!mongoUri) {
  console.error('Missing MONGODB_URI. Set it in .env before running this script.')
  process.exit(1)
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase()
}

function toDate(value: Date | string | null | undefined, fallback?: Date) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value
  if (typeof value === 'string' && value.trim()) {
    const parsed = new Date(value)
    if (!Number.isNaN(parsed.getTime())) return parsed
  }
  return fallback
}

async function loadFromPostgres(): Promise<SourceRow[]> {
  if (!databaseUrl) {
    console.log('No DATABASE_URL set — skipping Postgres export (Mongo-only setup).')
    return []
  }

  // Optional dependency — only needed when migrating historical Postgres rows.
  try {
    const { neon } = await import('@neondatabase/serverless')
    const sql = neon(databaseUrl)
    const rows = await sql`
      SELECT email, signup_source AS "signupSource", consent_given AS "consentGiven",
             consent_timestamp AS "consentTimestamp", created_at AS "createdAt",
             updated_at AS "updatedAt"
      FROM waitlist
      ORDER BY created_at ASC
    `
    return rows as SourceRow[]
  }
  catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (/Cannot find module|ERR_MODULE_NOT_FOUND/i.test(message)) {
      throw new Error(
        'DATABASE_URL is set but @neondatabase/serverless is not installed. '
        + 'Run: npm install -D @neondatabase/serverless && re-run this script. '
        + 'Or unset DATABASE_URL if there is no Postgres data to migrate.',
      )
    }
    throw error
  }
}

async function main() {
  console.log('Fetching source waitlist rows…')
  let rows: SourceRow[] = []

  try {
    rows = await loadFromPostgres()
  }
  catch (error) {
    console.error('Could not read Postgres waitlist. If you never used Postgres, ignore this.')
    console.error(error)
    process.exit(1)
  }

  console.log(`Found ${rows.length} source row(s).`)

  await mkdir(join(process.cwd(), 'backups'), { recursive: true })
  const backupPath = join(
    process.cwd(),
    'backups',
    `waitlist-postgres-${new Date().toISOString().replace(/[:.]/g, '-')}.json`,
  )
  await writeFile(backupPath, JSON.stringify(rows, null, 2), 'utf8')
  console.log(`Backup written to ${backupPath}`)

  if (rows.length === 0) {
    console.log('Nothing to migrate. Ensuring MongoDB indexes exist…')
  }

  const client = new MongoClient(mongoUri!)
  try {
    await client.connect()
    const collection = client.db(dbName).collection('waitlist')

    await collection.createIndexes([
      { key: { email: 1 }, name: 'waitlist_email_unique', unique: true },
      { key: { createdAt: -1 }, name: 'waitlist_createdAt_desc' },
    ])

    let inserted = 0
    let skipped = 0
    let missingConsent = 0

    for (const row of rows) {
      const email = normalizeEmail(String(row.email || ''))
      if (!email || !email.includes('@')) {
        skipped += 1
        continue
      }

      if (row.consentGiven !== true) {
        missingConsent += 1
        // Preserve the historical row but do not invent consent=true.
      }

      const createdAt = toDate(row.createdAt, new Date())!
      const updatedAt = toDate(row.updatedAt, createdAt)!
      const consentTimestamp = toDate(row.consentTimestamp, createdAt)!

      const result = await collection.updateOne(
        { email },
        {
          $setOnInsert: {
            email,
            signupSource: String(row.signupSource || 'landing_page').slice(0, 64),
            consentGiven: row.consentGiven === true,
            consentTimestamp,
            createdAt,
            updatedAt,
          },
        },
        { upsert: true },
      )

      if (result.upsertedCount === 1) inserted += 1
      else skipped += 1
    }

    const total = await collection.countDocuments()
    console.log('Migration complete.')
    console.log(`  Inserted: ${inserted}`)
    console.log(`  Skipped (duplicate / invalid): ${skipped}`)
    console.log(`  Rows without consent=true: ${missingConsent}`)
    console.log(`  MongoDB waitlist total: ${total}`)
    console.log('Postgres was not modified. Keep DATABASE_URL only until you verify MongoDB.')
  }
  finally {
    await client.close()
  }
}

main().catch((error) => {
  console.error('Migration failed:', error)
  process.exit(1)
})
