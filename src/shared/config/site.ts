export interface Site {
  themeColor: ThemeColor
  pageSize: number
  defaultDescriptionLength: number
  seo: {
    siteName: string
    defaultTitle: string
    defaultDescription: string
    defaultImage: string
    twitterHandle?: string
    locale: string
  }
  favicon: string
}

export type ThemeColor =
  'blue' | 'pink' | 'purple' | 'green' | 'yellow' | 'orange' | 'red'

/**
 * Site configuration.
 * Theme color, page size, default description length, SEO, favicon.
 */
export const site: Site = {
  themeColor: 'blue', // blue, pink, purple, green, yellow, orange, red
  pageSize: 10,
  defaultDescriptionLength: 120,
  favicon: 'https://files.guoqi.dev/podcast-favicon.ico',
  seo: {
    siteName: '整点薯条吧',
    defaultTitle: '整点薯条吧',
    defaultDescription: '人生的意义就是去码头整点薯条',
    defaultImage: 'https://files.guoqi.dev/podcast_og.png',
    twitterHandle: '@sun0225SUN',
    locale: 'zh_CN',
  },
}
