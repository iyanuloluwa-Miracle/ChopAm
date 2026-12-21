interface PageSeoOptions {
  title?: string
  description?: string
  socialTitle?: string
  socialDescription?: string
  image?: string
  imageAlt?: string
}

export function usePageSeo(options: PageSeoOptions = {}) {
  const route = useRoute()
  const title = options.title ? formatPageTitle(options.title) : DEFAULT_TITLE
  const description = options.description ?? DEFAULT_DESCRIPTION
  const socialTitle = options.socialTitle ?? SOCIAL_TITLE
  const socialDescription = options.socialDescription ?? SOCIAL_DESCRIPTION
  const image = options.image ?? OG_IMAGE
  const imageAlt = options.imageAlt ?? OG_IMAGE_ALT
  const url = () => canonicalUrl(route.path)

  useSeoMeta({
    title: options.title ?? DEFAULT_TITLE,
    description,
    ogTitle: socialTitle,
    ogDescription: socialDescription,
    ogType: 'website',
    ogUrl: url,
    ogSiteName: SITE_NAME,
    ogLocale: SITE_LOCALE,
    ogImage: image,
    ogImageSecureUrl: image,
    ogImageType: OG_IMAGE_TYPE,
    ogImageWidth: OG_IMAGE_WIDTH,
    ogImageHeight: OG_IMAGE_HEIGHT,
    ogImageAlt: imageAlt,
    twitterCard: 'summary_large_image',
    twitterTitle: socialTitle,
    twitterDescription: socialDescription,
    twitterImage: image,
    twitterImageAlt: imageAlt,
    twitterImageWidth: OG_IMAGE_WIDTH,
    twitterImageHeight: OG_IMAGE_HEIGHT,
  })

  useHead({
    link: [
      { rel: 'canonical', href: url },
    ],
  })
}
