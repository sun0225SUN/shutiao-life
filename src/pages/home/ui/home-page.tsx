import type { Episode, PodcastRSSInfo } from '@/entities/podcast'
import { PodcastLayout } from '@/widgets/podcast-layout'
import { Episodes } from './episodes'

interface HomePageProps {
  episodes: Episode[]
  podcastInfo: PodcastRSSInfo
  currentPage: number
}

export function HomePage({
  episodes,
  podcastInfo,
  currentPage,
}: HomePageProps) {
  return (
    <PodcastLayout podcastInfo={podcastInfo}>
      <Episodes
        episodes={episodes}
        currentPage={currentPage}
      />
    </PodcastLayout>
  )
}
