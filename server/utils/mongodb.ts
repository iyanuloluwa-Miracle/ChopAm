import { MongoClient, type Db } from 'mongodb'

const DEFAULT_DB_NAME = 'chopam'

type MongoCache = {
  client: MongoClient | null
  promise: Promise<MongoClient> | null
}

declare global {
  // eslint-disable-next-line no-var
  var __chopamMongoCache: MongoCache | undefined
}

function getCache(): MongoCache {
  if (!globalThis.__chopamMongoCache) {
    globalThis.__chopamMongoCache = { client: null, promise: null }
  }
  return globalThis.__chopamMongoCache
}

function getMongoUri() {
  const uri = process.env.MONGODB_URI?.trim()
  if (!uri) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Database is not configured. Set MONGODB_URI in your environment.',
    })
  }
  return uri
}

function getDbName() {
  return process.env.MONGODB_DB_NAME?.trim() || DEFAULT_DB_NAME
}

async function connectClient(): Promise<MongoClient> {
  const cache = getCache()

  if (cache.client) {
    return cache.client
  }

  if (!cache.promise) {
    const uri = getMongoUri()
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 8_000,
      connectTimeoutMS: 10_000,
    })

    cache.promise = client
      .connect()
      .then((connected) => {
        cache.client = connected
        return connected
      })
      .catch((error) => {
        // Allow a fresh reconnect attempt on the next request
        cache.promise = null
        cache.client = null
        throw error
      })
  }

  return cache.promise
}

export async function getMongoClient(): Promise<MongoClient> {
  try {
    return await connectClient()
  }
  catch (error: unknown) {
    if (error && typeof error === 'object' && 'statusCode' in error) {
      throw error
    }

    console.error('[mongodb] connection failed', error)
    throw createError({
      statusCode: 503,
      statusMessage: 'Unable to connect to the database. Please try again shortly.',
    })
  }
}

export async function getDb(): Promise<Db> {
  const client = await getMongoClient()
  return client.db(getDbName())
}

let indexesReady: Promise<void> | null = null

async function ensureWaitlistIndexes(db: Db) {
  if (!indexesReady) {
    indexesReady = (async () => {
      try {
        await db.collection('waitlist').createIndexes([
          { key: { email: 1 }, name: 'waitlist_email_unique', unique: true },
          { key: { createdAt: -1 }, name: 'waitlist_createdAt_desc' },
        ])
      }
      catch (error) {
        indexesReady = null
        console.error('[mongodb] failed to ensure waitlist indexes', error)
        throw error
      }
    })()
  }

  await indexesReady
}

export async function getWaitlistCollection() {
  const db = await getDb()
  await ensureWaitlistIndexes(db)
  return db.collection('waitlist')
}

let contactIndexesReady: Promise<void> | null = null

async function ensureContactIndexes(db: Db) {
  if (!contactIndexesReady) {
    contactIndexesReady = (async () => {
      try {
        await db.collection('contact_messages').createIndexes([
          { key: { createdAt: -1 }, name: 'contact_createdAt_desc' },
          { key: { status: 1 }, name: 'contact_status' },
        ])
      }
      catch (error) {
        contactIndexesReady = null
        console.error('[mongodb] failed to ensure contact indexes', error)
        throw error
      }
    })()
  }

  await contactIndexesReady
}

export async function getContactMessagesCollection() {
  const db = await getDb()
  await ensureContactIndexes(db)
  return db.collection('contact_messages')
}
