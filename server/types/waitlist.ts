import type { ObjectId } from 'mongodb'

export type WaitlistDocument = {
  _id: ObjectId
  email: string
  signupSource: string
  consentGiven: boolean
  consentTimestamp: Date
  createdAt: Date
  updatedAt: Date
}

export type WaitlistInsert = Omit<WaitlistDocument, '_id'>
