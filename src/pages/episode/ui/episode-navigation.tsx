import { Link } from '@tanstack/react-router'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { Episode } from '@/entities/podcast'

export interface EpisodeNeighbors {
  previousEpisode?: Episode
  nextEpisode?: Episode
}

export function EpisodeNavigation({
  previousEpisode,
  nextEpisode,
}: EpisodeNeighbors) {
  const { t } = useTranslation()

  if (!previousEpisode && !nextEpisode) return null

  return (
    <div className='border-border mt-12 grid grid-cols-1 gap-4 border-t pt-8 md:grid-cols-2'>
      {previousEpisode ? (
        <EpisodeCard
          episode={previousEpisode}
          direction='prev'
          label={t('episodes.previous')}
        />
      ) : (
        <div />
      )}
      {nextEpisode ? (
        <EpisodeCard
          episode={nextEpisode}
          direction='next'
          label={t('episodes.next')}
        />
      ) : (
        <div />
      )}
    </div>
  )
}

function EpisodeCard({
  episode,
  direction,
  label,
}: {
  episode: Episode
  direction: 'prev' | 'next'
  label: string
}) {
  return (
    <Link
      to='/episodes/$episodeId'
      params={{ episodeId: episode.id }}
      className='group border-border bg-card hover:bg-accent/50 flex flex-col gap-2 rounded-xl border p-4 transition-colors'
    >
      <div className='text-muted-foreground flex items-center gap-2 text-sm'>
        {direction === 'prev' && (
          <ChevronLeft className='size-4 transition-transform group-hover:-translate-x-1' />
        )}
        <span>{label}</span>
        {direction === 'next' && (
          <ChevronRight className='size-4 transition-transform group-hover:translate-x-1' />
        )}
      </div>
      <span className='line-clamp-2 text-lg font-medium'>{episode.title}</span>
    </Link>
  )
}
