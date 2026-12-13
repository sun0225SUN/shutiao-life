import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import {
  getEpisodes,
  getPodcast,
  mergePodcastInfo,
} from '@/entities/podcast/feed'
import { HomePage } from '@/pages/home'
import { site } from '@/shared/config/site'

const searchSchema = z.object({
  page: z.number().int().positive().optional(),
})

export const Route = createFileRoute('/')({
  component: HomeRoute,
  validateSearch: searchSchema,
  loader: async () => {
    const episodes = await getEpisodes()
    const rssInfo = await getPodcast()
    const podcastInfo = mergePodcastInfo(rssInfo)
    return { episodes, podcastInfo }
  },
  head: ({ loaderData }) => {
    const podcastInfo = loaderData?.podcastInfo
    const title =
      site.seo.defaultTitle && site.seo.defaultTitle !== 'Podcast'
        ? site.seo.defaultTitle
        : podcastInfo?.title || site.seo.defaultTitle
    const description =
      site.seo.defaultDescription &&
      site.seo.defaultDescription !== 'A podcast platform'
        ? site.seo.defaultDescription
        : podcastInfo?.description || site.seo.defaultDescription
    const truncatedDescription =
      description.length > 160 ? `${description.slice(0, 160)}...` : description
    const image =
      site.seo.defaultImage && site.seo.defaultImage !== '/og-image.png'
        ? site.seo.defaultImage
        : podcastInfo?.cover || site.seo.defaultImage

    return {
      meta: [
        {
          title,
        },
        {
          name: 'description',
          content: truncatedDescription,
        },
        {
          property: 'og:title',
          content: title,
        },
        {
          property: 'og:description',
          content: truncatedDescription,
        },
        {
          property: 'og:image',
          content: image,
        },
        {
          property: 'og:type',
          content: 'website',
        },
        {
          property: 'og:url',
          content: podcastInfo?.link || site.seo.siteName,
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          name: 'twitter:title',
          content: title,
        },
        {
          name: 'twitter:description',
          content: truncatedDescription,
        },
        {
          name: 'twitter:image',
          content: image,
        },
      ],
    }
  },
})

function HomeRoute() {
  const { episodes, podcastInfo } = Route.useLoaderData()
  const { page = 1 } = Route.useSearch()

  return (
    <HomePage
      episodes={episodes}
      podcastInfo={podcastInfo}
      currentPage={page}
    />
  )
}
