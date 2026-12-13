import { createRootRouteWithContext } from '@tanstack/react-router'
import { detectLocale } from '@/app/i18n/config'
import appCss from '@/app/styles/globals.css?url'
import { RootDocument } from '@/app/ui/root-document'
import { NotFound } from '@/pages/not-found'
import { site } from '@/shared/config/site'

interface MyRouterContext {
  detectedLocale?: string
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async (opts) => {
    let acceptLanguage: string | null = null

    const request = 'request' in opts ? opts.request : undefined

    if (
      request &&
      typeof request === 'object' &&
      'headers' in request &&
      request.headers instanceof Headers
    ) {
      acceptLanguage = request.headers.get('accept-language')
    }

    const detectedLocale = detectLocale(acceptLanguage)

    return {
      detectedLocale,
    }
  },
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        name: 'description',
        content: site.seo.defaultDescription,
      },
      {
        property: 'og:site_name',
        content: site.seo.siteName,
      },
      {
        property: 'og:locale',
        content: site.seo.locale,
      },
      {
        name: 'twitter:site',
        content: site.seo.twitterHandle || '',
      },
      {
        name: 'referrer',
        content: 'no-referrer',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        type: 'image/x-icon',
        href: site.favicon,
      },
    ],
  }),

  notFoundComponent: NotFound,
  shellComponent: RootDocument,
})
