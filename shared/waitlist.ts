export const WAITLIST_CODES = {
  JOINED: 'WAITLIST_JOINED',
  ALREADY_REGISTERED: 'WAITLIST_ALREADY_REGISTERED',
  EMPTY_EMAIL: 'EMPTY_EMAIL',
  INVALID_EMAIL: 'INVALID_EMAIL',
  CONSENT_REQUIRED: 'CONSENT_REQUIRED',
  RATE_LIMITED: 'RATE_LIMITED',
  SERVER_ERROR: 'SERVER_ERROR',
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT: 'TIMEOUT',
} as const

export type WaitlistCode = typeof WAITLIST_CODES[keyof typeof WAITLIST_CODES]

export type WaitlistSuccessResponse = {
  success: true
  code: typeof WAITLIST_CODES.JOINED | typeof WAITLIST_CODES.ALREADY_REGISTERED
  total: number
}

export type WaitlistErrorResponse = {
  success: false
  code: WaitlistCode
  message: string
}

export type WaitlistApiResponse = WaitlistSuccessResponse | WaitlistErrorResponse
