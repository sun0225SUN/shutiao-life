import { createFileRoute, notFound } from '@tanstack/react-router'
import {
  getEpisodes,
  getPodcast,
  mergePodcastInfo,
} from '@/entities/podcast/feed'
import { EpisodePage } from '@/pages/episode'
import { site } from '@/shared/config/site'

export const Route = createFileRoute('/episodes/$episodeId')({
  component: EpisodeRoute,
  loader: async ({ params }) => {
    const episodes = await getEpisodes()
    const rssInfo = await getPodcast()
    const podcastInfo = mergePodcastInfo(rssInfo)
    const index = episodes.findIndex(
      (episode) => episode.id === params.episodeId,
    )
    if (index === -1) {
      throw notFound()
    }
    return {
      episode: episodes[index],
      podcastInfo,
      previousEpisode: episodes[index + 1],
      nextEpisode: episodes[index - 1],
    }
  },
  head: ({ loaderData }) => {
    const episode = loaderData?.episode
    const podcastInfo = loaderData?.podcastInfo
    if (!episode || !podcastInfo) {
      return {}
    }

    const podcastTitle =
      site.seo.defaultTitle && site.seo.defaultTitle !== 'Podcast'
        ? site.seo.defaultTitle
        : podcastInfo.title || site.seo.defaultTitle
    const title = `${episode.title} - ${podcastTitle}`
    const description =
      episode.description ||
      (site.seo.defaultDescription &&
      site.seo.defaultDescription !== 'A podcast platform'
        ? site.seo.defaultDescription
        : podcastInfo.description || site.seo.defaultDescription)
    const truncatedDescription =
      description.length > 160 ? `${description.slice(0, 160)}...` : description
    const image =
      site.seo.defaultImage && site.seo.defaultImage !== '/og-image.png'
        ? site.seo.defaultImage
        : podcastInfo.cover || site.seo.defaultImage
    const baseUrl =
      site.seo.siteName && site.seo.siteName !== 'Podcast'
        ? site.seo.siteName
        : podcastInfo.link || site.seo.siteName
    const url = `${baseUrl}/episodes/${episode.id}`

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
          content: 'article',
        },
        {
          property: 'og:url',
          content: url,
        },
        {
          property: 'article:published_time',
          content: episode.published,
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

function EpisodeRoute() {
  return <EpisodePage {...Route.useLoaderData()} />
}
