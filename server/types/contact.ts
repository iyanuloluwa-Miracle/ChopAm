import type { ObjectId } from 'mongodb'

export const CONTACT_STATUSES = ['unread', 'read', 'replied', 'archived'] as const

export type ContactStatus = (typeof CONTACT_STATUSES)[number]

export type ContactMessageDocument = {
  _id: ObjectId
  fullName: string
  email: string
  subject: string
  message: string
  status: ContactStatus
  createdAt: Date
  updatedAt: Date
}

export type ContactMessageInsert = Omit<ContactMessageDocument, '_id'>
