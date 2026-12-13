import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import type { Episode } from '@/entities/podcast'
import { getPageStore } from '@/features/browse-episodes'
import { setInitialEpisode, Waveform } from '@/features/play-episode'
import { site } from '@/shared/config/site'
import { EpisodeItem } from './episode-item'
import { EpisodesPagination } from './pagination'

interface EpisodesProps {
  episodes: Episode[]
  currentPage: number
}

export function Episodes({ episodes, currentPage }: EpisodesProps) {
  useEffect(() => {
    const pageStore = getPageStore()
    pageStore.setState(() => ({ currentPage }))
  }, [currentPage])

  useEffect(() => {
    if (episodes.length > 0) {
      setInitialEpisode(episodes[0])
    }
  }, [episodes])

  return (
    <>
      <EpisodesDesktop
        episodes={episodes}
        currentPage={currentPage}
      />
      <EpisodesMobile
        episodes={episodes}
        currentPage={currentPage}
      />
    </>
  )
}

function EpisodesDesktop({ episodes, currentPage }: EpisodesProps) {
  const { t } = useTranslation()
  const pageSize = site.pageSize
  const totalPages = Math.ceil(episodes.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const currentEpisodes = episodes.slice(startIndex, startIndex + pageSize)

  return (
    <div className='hidden w-full flex-col md:flex'>
      <div className='border-border bg-background/5 sticky top-0 z-10 border-b backdrop-blur-xs'>
        <Waveform className='h-24 w-full' />
        <h1 className='absolute inset-0 top-10 px-10 text-2xl font-bold lg:px-20'>
          {t('episodes.title')}
        </h1>
      </div>

      {episodes.length === 0 ? (
        <p className='text-muted-foreground py-10 text-center'>
          {t('episodes.noEpisodes')}
        </p>
      ) : (
        <>
          <ul className='flex flex-col'>
            {currentEpisodes.map((episode) => (
              <EpisodeItem
                key={episode.id}
                episode={episode}
                variant='desktop'
              />
            ))}
          </ul>

          <EpisodesPagination
            currentPage={currentPage}
            totalPages={totalPages}
            paddingClassName='px-10 lg:px-20 py-12'
          />
        </>
      )}
    </div>
  )
}

function EpisodesMobile({ episodes, currentPage }: EpisodesProps) {
  const { t } = useTranslation()
  const pageSize = site.pageSize
  const totalPages = Math.ceil(episodes.length / pageSize)
  const startIndex = (currentPage - 1) * pageSize
  const currentEpisodes = episodes.slice(startIndex, startIndex + pageSize)

  return (
    <div className='flex w-full flex-col md:hidden'>
      {episodes.length === 0 ? (
        <p className='text-muted-foreground py-8 text-center'>
          {t('episodes.noEpisodes')}
        </p>
      ) : (
        <>
          <ul className='flex flex-col'>
            {currentEpisodes.map((episode) => (
              <EpisodeItem
                key={episode.id}
                episode={episode}
                variant='mobile'
              />
            ))}
          </ul>

          <EpisodesPagination
            currentPage={currentPage}
            totalPages={totalPages}
            paddingClassName='px-4 py-8'
          />
        </>
      )}
    </div>
  )
}
