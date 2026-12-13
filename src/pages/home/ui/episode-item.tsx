import { Link } from '@tanstack/react-router'
import { useSelector } from '@tanstack/react-store'
import { NotepadText, Pause, Play } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ReactMarkdown, { type Components } from 'react-markdown'
import type { Episode } from '@/entities/podcast'
import {
  getPlayerStore,
  pause,
  play,
  setCurrentEpisode,
} from '@/features/play-episode'
import { cn } from '@/shared/lib/cn'

const markdownComponents: Partial<Components> = {
  a: ({ href, children }) => (
    <a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className='text-theme hover:text-theme-hover font-medium underline transition-colors'
    >
      {children}
    </a>
  ),
  img: () => null,
  h1: ({ children }) => <span>{children}</span>,
  h2: ({ children }) => <span>{children}</span>,
  h3: ({ children }) => <span>{children}</span>,
  h4: ({ children }) => <span>{children}</span>,
  h5: ({ children }) => <span>{children}</span>,
  h6: ({ children }) => <span>{children}</span>,
  p: ({ children }) => <span>{children} </span>,
  ul: ({ children }) => <span>{children}</span>,
  ol: ({ children }) => <span>{children}</span>,
  li: ({ children }) => <span>{children} </span>,
  blockquote: ({ children }) => <span>{children}</span>,
}

interface EpisodeItemProps {
  episode: Episode
  variant: 'desktop' | 'mobile'
}

export function EpisodeItem({ episode, variant }: EpisodeItemProps) {
  const { t, i18n } = useTranslation()
  const isDesktop = variant === 'desktop'
  const playerStore = getPlayerStore()
  const currentEpisode = useSelector(
    playerStore,
    (state) => state.currentEpisode,
  )
  const isPlaying = useSelector(playerStore, (state) => state.isPlaying)
  const isCurrentEpisode = currentEpisode?.id === episode.id
  const isCurrentlyPlaying = isCurrentEpisode && isPlaying

  const handlePlayPause = () => {
    if (isCurrentlyPlaying) {
      pause()
    } else if (isCurrentEpisode) {
      play()
    } else {
      setCurrentEpisode(episode)
    }
  }

  return (
    <li
      className={cn(
        'border-border flex flex-col gap-3 border-b',
        isDesktop ? 'px-10 py-12 lg:px-20' : 'p-8',
      )}
    >
      {episode.published && (
        <time
          className={cn(
            'text-muted-foreground',
            isDesktop ? 'text-sm' : 'text-xs',
          )}
        >
          {new Date(episode.published).toLocaleDateString(
            i18n.language === 'zh' ? 'zh-CN' : 'en-US',
            {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            },
          )}
        </time>
      )}
      <Link
        to='/episodes/$episodeId'
        params={{ episodeId: episode.id }}
        className={cn(
          'hover:text-theme cursor-pointer font-bold transition-colors',
          isDesktop ? 'text-2xl' : 'text-xl',
        )}
      >
        {episode.title}
      </Link>
      {episode.description && (
        <div
          className={cn(
            'text-foreground/80 line-clamp-2 cursor-pointer leading-relaxed',
            !isDesktop && 'text-sm',
          )}
        >
          <ReactMarkdown components={markdownComponents}>
            {episode.description}
          </ReactMarkdown>
        </div>
      )}
      <div
        className={cn(
          'text-theme hover:text-theme-hover mt-2 flex items-center font-medium transition-colors duration-150',
          isDesktop ? 'gap-4 text-sm' : 'flex-wrap gap-3 text-xs',
        )}
      >
        <button
          type='button'
          onClick={handlePlayPause}
          className={cn(
            'text-theme hover:text-theme-hover flex cursor-pointer items-center font-medium',
            isDesktop ? 'gap-2' : 'gap-1.5',
          )}
        >
          {isCurrentlyPlaying ? (
            <Pause
              className={cn('shrink-0', isDesktop ? 'size-4' : 'size-3.5')}
            />
          ) : (
            <Play
              className={cn('shrink-0', isDesktop ? 'size-4' : 'size-3.5')}
            />
          )}
          <span>
            {isCurrentlyPlaying ? t('episodes.pause') : t('episodes.listen')}
          </span>
        </button>
        <span className='text-muted-foreground'>/</span>
        <Link
          to='/episodes/$episodeId'
          params={{ episodeId: episode.id }}
          className={cn(
            'text-theme hover:text-theme-hover flex cursor-pointer items-center font-medium transition-colors duration-150',
            isDesktop ? 'gap-2' : 'gap-1.5',
          )}
        >
          <NotepadText
            className={cn('shrink-0', isDesktop ? 'size-4' : 'size-3.5')}
          />
          <p>{t('episodes.showNotes')}</p>
        </Link>
      </div>
    </li>
  )
}
