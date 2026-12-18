export const CONTACT_SUBJECTS = [
  'General Enquiry',
  'Feature Suggestion',
  'Partnership',
  'Technical Support',
  'Feedback',
  'Others',
] as const

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number]

export const MESSAGE_MIN_LENGTH = 10
export const MESSAGE_MAX_LENGTH = 2000
