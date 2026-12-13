import './episode.css'

import { Link } from '@tanstack/react-router'
import { useSelector } from '@tanstack/react-store'
import { ChevronLeft, Pause, Play } from 'lucide-react'
import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Episode } from '@/entities/podcast'
import { getPageStore } from '@/features/browse-episodes'
import {
  getPlayerStore,
  pause,
  play,
  seek,
  setCurrentEpisode,
  setInitialEpisode,
  Waveform,
} from '@/features/play-episode'
import { cn } from '@/shared/lib/cn'
import { useIsClient } from '@/shared/lib/use-is-client'
import { extractImagesFromMarkdown, parseTimeStamps } from '../lib/markdown'
import { EpisodeNavigation, type EpisodeNeighbors } from './episode-navigation'
import { ImageLightbox, ImageWithLightbox } from './lightbox/lightbox'
import { useLightbox } from './lightbox/use-lightbox'

interface EpisodeDetailProps extends EpisodeNeighbors {
  episode: Episode
}

export function EpisodeDetail({ episode, ...neighbors }: EpisodeDetailProps) {
  const lightbox = useLightbox()

  const images = useMemo(() => {
    const content = episode.content ?? episode.description ?? ''
    return extractImagesFromMarkdown(content)
  }, [episode.content, episode.description])

  const content = useMemo(() => {
    return parseTimeStamps(episode.content ?? episode.description ?? '')
  }, [episode.content, episode.description])

  useEffect(() => {
    window.scrollTo({ top: 0 })
    setInitialEpisode(episode)
  }, [episode])

  const markdownComponents: Partial<Components> = {
    a: ({ href, children }) => {
      if (href?.startsWith('#t=')) {
        const timeStr = href.replace('#t=', '')
        return (
          <button
            type='button'
            className='text-theme cursor-pointer border-none bg-transparent p-0 font-mono font-medium hover:underline'
            onClick={(e) => {
              e.preventDefault()
              const parts = timeStr.split(':').map(Number).reverse()
              const seconds = parts.reduce(
                (acc, curr, i) => acc + curr * 60 ** i,
                0,
              )

              seek(seconds)
            }}
          >
            {children}
          </button>
        )
      }

      return (
        <a
          href={href}
          target='_blank'
          rel='noopener noreferrer'
          className='text-theme hover:text-theme-hover font-medium underline transition-colors'
        >
          {children}
        </a>
      )
    },
    img: ({ src, alt }: { src?: string; alt?: string }) => {
      const imageIndex = src ? images.findIndex((img) => img.src === src) : -1
      return (
        <ImageWithLightbox
          src={src}
          alt={alt}
          index={Math.max(imageIndex, 0)}
          onOpen={lightbox.open}
        />
      )
    },
  }

  return (
    <>
      <EpisodeDetailDesktop
        episode={episode}
        {...neighbors}
        content={content}
        markdownComponents={markdownComponents}
      />
      <EpisodeDetailMobile
        episode={episode}
        {...neighbors}
        content={content}
        markdownComponents={markdownComponents}
      />
      <ImageLightbox
        images={images}
        open={lightbox.isOpen}
        index={lightbox.currentIndex}
        onClose={lightbox.close}
        onViewChange={lightbox.setIndex}
      />
    </>
  )
}

interface EpisodeDetailDesktopProps extends EpisodeDetailProps {
  content: string
  markdownComponents: Partial<Components>
}

function EpisodeDetailDesktop({
  episode,
  content,
  markdownComponents,
  ...neighbors
}: EpisodeDetailDesktopProps) {
  const isClient = useIsClient()
  const { t, i18n } = useTranslation()
  const publishedDate = new Date(episode.published)
  const pageStore = getPageStore()
  const currentPage = useSelector(pageStore, (state) => state.currentPage)
  const playerStore = getPlayerStore()
  const currentEpisode = useSelector(
    playerStore,
    (state) => state.currentEpisode,
  )
  const isPlaying = useSelector(playerStore, (state) => state.isPlaying)

  const isCurrentEpisodePlaying = currentEpisode?.id === episode.id && isPlaying

  const handlePlayPause = () => {
    if (isCurrentEpisodePlaying) {
      pause()
    } else if (currentEpisode?.id === episode.id) {
      play()
    } else {
      setCurrentEpisode(episode)
    }
  }

  return (
    <section className='hidden w-full flex-col md:flex'>
      <div className='border-border bg-background/5 sticky top-0 z-10 border-b backdrop-blur-xs'>
        <Waveform className='h-24 w-full' />
        <Link
          to='/'
          search={{ page: currentPage === 1 ? undefined : currentPage }}
          className={cn(
            'absolute inset-0 flex items-center gap-2 px-10 lg:px-20',
            'hover:text-muted-foreground text-base transition-colors',
          )}
        >
          <ChevronLeft className='size-4' />
          <span className='font-bold'>{t('episodes.back')}</span>
        </Link>
      </div>

      <article className='px-10 py-16 lg:px-20'>
        <div className='flex items-center gap-6'>
          <button
            type='button'
            onClick={handlePlayPause}
            className={cn(
              'group mt-2 flex h-18 w-18 shrink-0 items-center justify-center',
              'bg-theme rounded-full',
              'shadow-theme/20 shadow-lg',
              'hover:bg-theme-hover hover:shadow-theme/30 transition-all hover:scale-105 hover:shadow-xl',
              'focus:ring-theme cursor-pointer focus:ring-2 focus:ring-offset-2 focus:outline-none',
            )}
            aria-label={
              isCurrentEpisodePlaying
                ? t('episodes.pauseEpisode')
                : t('episodes.playEpisode')
            }
          >
            {isCurrentEpisodePlaying ? (
              <Pause className='h-8 w-8 fill-white text-white' />
            ) : (
              <Play className='h-8 w-8 fill-white text-white' />
            )}
          </button>

          <div className='flex flex-col'>
            <h1 className='text-foreground mt-2 text-4xl font-bold'>
              {episode.title}
            </h1>
            <time className='text-muted-foreground order-first font-mono text-sm leading-7'>
              {publishedDate.toLocaleDateString(
                i18n.language === 'zh' ? 'zh-CN' : 'en-US',
                {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                },
              )}
            </time>
          </div>
        </div>

        <div
          className={cn(
            'episode-content transition-opacity duration-300',
            isClient ? 'opacity-100' : 'opacity-0',
          )}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {content}
          </ReactMarkdown>
        </div>

        <EpisodeNavigation {...neighbors} />
      </article>
    </section>
  )
}

interface EpisodeDetailMobileProps extends EpisodeDetailProps {
  content: string
  markdownComponents: Partial<Components>
}

function EpisodeDetailMobile({
  episode,
  content,
  markdownComponents,
  ...neighbors
}: EpisodeDetailMobileProps) {
  const isClient = useIsClient()
  const { t, i18n } = useTranslation()
  const publishedDate = new Date(episode.published)
  const pageStore = getPageStore()
  const currentPage = useSelector(pageStore, (state) => state.currentPage)
  const playerStore = getPlayerStore()
  const currentEpisode = useSelector(
    playerStore,
    (state) => state.currentEpisode,
  )
  const isPlaying = useSelector(playerStore, (state) => state.isPlaying)

  const isCurrentEpisodePlaying = currentEpisode?.id === episode.id && isPlaying

  const handlePlayPause = () => {
    if (isCurrentEpisodePlaying) {
      pause()
    } else if (currentEpisode?.id === episode.id) {
      play()
    } else {
      setCurrentEpisode(episode)
    }
  }

  return (
    <section className='flex w-full flex-col md:hidden'>
      <div className='bg-background/5 sticky top-0 z-10 h-14 w-full backdrop-blur-xs'>
        <Link
          to='/'
          search={{ page: currentPage === 1 ? undefined : currentPage }}
          className={cn(
            'absolute inset-0 flex items-center justify-center gap-2',
            'text-foreground hover:text-muted-foreground cursor-pointer text-sm transition-colors',
          )}
        >
          <ChevronLeft className='text-foreground size-4' />
          <span className='font-bold'>{t('episodes.back')}</span>
        </Link>
      </div>

      <article className='p-8'>
        <div className='flex items-center gap-4'>
          <button
            type='button'
            onClick={handlePlayPause}
            className={cn(
              'group mt-2 flex h-14 w-14 shrink-0 items-center justify-center',
              'bg-theme rounded-full',
              'shadow-theme/20 shadow-lg',
              'hover:bg-theme-hover hover:shadow-theme/30 transition-all hover:scale-105 hover:shadow-xl',
              'focus:ring-theme cursor-pointer focus:ring-2 focus:ring-offset-2 focus:outline-none',
            )}
            aria-label={
              isCurrentEpisodePlaying
                ? t('episodes.pauseEpisode')
                : t('episodes.playEpisode')
            }
          >
            {isCurrentEpisodePlaying ? (
              <Pause className='h-6 w-6 fill-white text-white' />
            ) : (
              <Play className='h-6 w-6 fill-white text-white' />
            )}
          </button>

          <div className='flex flex-col'>
            <h1 className='text-foreground mt-2 text-2xl font-bold'>
              {episode.title}
            </h1>
            <time className='text-muted-foreground order-first font-mono text-xs leading-7'>
              {publishedDate.toLocaleDateString(
                i18n.language === 'zh' ? 'zh-CN' : 'en-US',
                {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                },
              )}
            </time>
          </div>
        </div>

        <div
          className={cn(
            'episode-content transition-opacity duration-300',
            isClient ? 'opacity-100' : 'opacity-0',
          )}
        >
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {content}
          </ReactMarkdown>
        </div>

        <EpisodeNavigation {...neighbors} />
      </article>
    </section>
  )
}
