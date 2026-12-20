interface PageSeoOptions {
  title?: string
  description?: string
}

export function usePageSeo(options: PageSeoOptions = {}) {
  const route = useRoute()
  const title = options.title ? formatPageTitle(options.title) : DEFAULT_TITLE
  const description = options.description ?? DEFAULT_DESCRIPTION

  useSeoMeta({
    title: options.title ?? DEFAULT_TITLE,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: 'website',
    ogUrl: () => canonicalUrl(route.path),
    ogSiteName: SITE_NAME,
    ogImage: OG_IMAGE,
    twitterCard: 'summary_large_image',
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: OG_IMAGE,
  })
}
