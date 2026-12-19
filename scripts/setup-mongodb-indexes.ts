/**
 * Ensure waitlist indexes exist on MongoDB Atlas.
 *
 * Usage:
 *   npx tsx --env-file=.env scripts/setup-mongodb-indexes.ts
 *
 * Requires:
 *   MONGODB_URI
 *   MONGODB_DB_NAME (optional, defaults to chopam_local)
 */
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI?.trim()
const dbName = process.env.MONGODB_DB_NAME?.trim() || 'chopam_local'

if (!uri) {
  console.error('Missing MONGODB_URI. Set it in .env before running this script.')
  process.exit(1)
}

async function main() {
  const client = new MongoClient(uri!)

  try {
    await client.connect()
    const collection = client.db(dbName).collection('waitlist')

    await collection.createIndexes([
      { key: { email: 1 }, name: 'waitlist_email_unique', unique: true },
      { key: { createdAt: -1 }, name: 'waitlist_createdAt_desc' },
    ])

    const indexes = await collection.indexes()
    console.log(`Indexes ready on ${dbName}.waitlist:`)
    for (const index of indexes) {
      console.log(`  - ${index.name}: ${JSON.stringify(index.key)}${index.unique ? ' (unique)' : ''}`)
    }
  }
  finally {
    await client.close()
  }
}

main().catch((error) => {
  console.error('Failed to set up MongoDB indexes:', error)
  process.exit(1)
})
