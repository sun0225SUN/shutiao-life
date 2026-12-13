import '@vidstack/react/player/styles/base.css'
import '@vidstack/react/player/styles/default/theme.css'
import '@vidstack/react/player/styles/default/layouts/audio.css'

import { useSelector } from '@tanstack/react-store'
import {
  MediaPlayer,
  MediaProvider,
  useMediaPlayer,
  useMediaState,
} from '@vidstack/react'
import { useEffect, useRef } from 'react'
import {
  getPlayerStore,
  resetSeek,
  setIsPlaying,
} from '@/features/play-episode'
import { cn } from '@/shared/lib/cn'
import { PlayerLayoutDesktop } from './layout-desktop'
import { PlayerLayoutMobile } from './layout-mobile'

export function Player() {
  const playerStore = getPlayerStore()
  const currentEpisode = useSelector(
    playerStore,
    (state) => state.currentEpisode,
  )

  return (
    <div
      className={cn(
        'fixed right-0 bottom-0 left-0 z-50 md:left-96 lg:left-112',
        'bg-background/5 border-t backdrop-blur-xs',
        'transition-all duration-300 ease-in-out',
        currentEpisode
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0',
      )}
    >
      {currentEpisode && (
        <MediaPlayer
          key={currentEpisode.id}
          src={currentEpisode.audio.src}
          viewType='audio'
          streamType='on-demand'
          logLevel='warn'
          playsInline
          title={currentEpisode.title}
        >
          <MediaProvider />
          <PlayerContent episodeId={currentEpisode.id} />
          <PlayerLayoutDesktop />
          <PlayerLayoutMobile />
        </MediaPlayer>
      )}
    </div>
  )
}

function PlayerContent({ episodeId }: { episodeId: string }) {
  const player = useMediaPlayer()
  const playerStore = getPlayerStore()
  const isPlaying = useSelector(playerStore, (state) => state.isPlaying)
  const seekTime = useSelector(playerStore, (state) => state.seekTime)
  const canPlay = useMediaState('canPlay')
  const paused = useMediaState('paused')
  const readyToSync = useRef(false)

  // Listen to player events and sync to store
  useEffect(() => {
    if (!player) return

    const syncPlayback = (playing: boolean) => {
      // The previous player can pause as its provider is being detached.
      if (
        readyToSync.current &&
        playerStore.get().currentEpisode?.id === episodeId
      ) {
        setIsPlaying(playing)
      }
    }

    const handlePlay = () => syncPlayback(true)
    const handlePause = () => syncPlayback(false)

    player.addEventListener('play', handlePlay)
    player.addEventListener('pause', handlePause)
    player.addEventListener('ended', handlePause)

    return () => {
      player.removeEventListener('play', handlePlay)
      player.removeEventListener('pause', handlePause)
      player.removeEventListener('ended', handlePause)
    }
  }, [episodeId, player, playerStore])

  // Handle playback state
  useEffect(() => {
    readyToSync.current = canPlay
    if (!player || !canPlay) return

    if (isPlaying && player.paused) {
      player.play().catch((error) => {
        if (playerStore.get().currentEpisode?.id === episodeId) {
          console.error('Failed to play:', error)
          setIsPlaying(false)
        }
      })
    } else if (!isPlaying && !player.paused) {
      player.pause()
    }
  }, [episodeId, player, playerStore, isPlaying, canPlay])

  // Handle seek request
  useEffect(() => {
    if (player && seekTime !== null) {
      player.currentTime = seekTime
      resetSeek()
    }
  }, [player, seekTime])

  // Space bar shortcut
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== ' ' || event.repeat) return

      const target = event.target as HTMLElement
      const isInputElement =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable

      if (isInputElement) return

      event.preventDefault()
      if (player && canPlay) {
        if (paused) {
          player.play()
        } else {
          player.pause()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [player, paused, canPlay])

  return null
}
