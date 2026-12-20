export const SITE_URL = 'https://chopam.click'
export const SITE_NAME = 'ChopAm'
export const THEME_COLOR = '#ffa600'
export const DEFAULT_TITLE = 'ChopAm | Nigerian Meal Planner & Budget-Friendly Recipes'
export const DEFAULT_DESCRIPTION = 'Plan Nigerian meals around your weekly budget and household size. Create a personalised market list with ChopAm. Join the waitlist for early access.'
export const OG_IMAGE = `${SITE_URL}/hero/chopam-hero-woman.jpg`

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
