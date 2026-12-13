import type { Episode, PodcastRSSInfo } from '@/entities/podcast'
import { PodcastLayout } from '@/widgets/podcast-layout'
import { EpisodeDetail } from './episode-detail'
import type { EpisodeNeighbors } from './episode-navigation'

interface EpisodePageProps extends EpisodeNeighbors {
  episode: Episode
  podcastInfo: PodcastRSSInfo
}

export function EpisodePage({
  episode,
  podcastInfo,
  previousEpisode,
  nextEpisode,
}: EpisodePageProps) {
  return (
    <PodcastLayout podcastInfo={podcastInfo}>
      <EpisodeDetail
        episode={episode}
        previousEpisode={previousEpisode}
        nextEpisode={nextEpisode}
      />
    </PodcastLayout>
  )
}
