export const SITE_URL = 'https://www.chopam.click'
export const SITE_NAME = 'ChopAm'
export const SITE_LOCALE = 'en_NG'
export const THEME_COLOR = '#ffa600'
export const DEFAULT_TITLE = 'ChopAm | Nigerian Meal Planner & Budget-Friendly Recipes'
export const DEFAULT_DESCRIPTION = 'Plan Nigerian meals around your weekly budget and household size. Create a personalised market list with ChopAm. Join the waitlist for early access.'
export const SOCIAL_TITLE = 'ChopAm — Never Stress About What to Eat Again'
export const SOCIAL_DESCRIPTION = 'Discover meal ideas, plan Nigerian meals around your budget and take the stress out of deciding what to eat. Join the ChopAm waitlist today!'
export const OG_IMAGE_PATH = '/images/chopam-og-preview.png'
export const OG_IMAGE = `${SITE_URL}${OG_IMAGE_PATH}`
export const OG_IMAGE_ALT = 'ChopAm meal planner preview with a woman holding jollof rice, chicken and plantain'
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const OG_IMAGE_TYPE = 'image/png'

export function formatPageTitle(titleChunk?: string | null) {
  if (!titleChunk || titleChunk === SITE_NAME) {
    return DEFAULT_TITLE
  }

  if (
    titleChunk === DEFAULT_TITLE
    || titleChunk.startsWith(`${SITE_NAME} |`)
    || titleChunk.endsWith(` | ${SITE_NAME}`)
  ) {
    return titleChunk
  }

  return `${titleChunk} | ${SITE_NAME}`
}

export function canonicalUrl(path = '/') {
  if (!path || path === '/') {
    return `${SITE_URL}/`
  }

  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
