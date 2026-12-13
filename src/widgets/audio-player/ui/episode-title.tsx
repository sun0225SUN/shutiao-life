import { useSelector } from '@tanstack/react-store'
import { getPlayerStore } from '@/features/play-episode'
import { ScrollTextContainer, ScrollTextRow } from './scroll-text'

export function EpisodeTitle() {
  const playerStore = getPlayerStore()
  const currentEpisode = useSelector(
    playerStore,
    (state) => state.currentEpisode,
  )
  const isPlaying = useSelector(playerStore, (state) => state.isPlaying)

  if (!currentEpisode) {
    return null
  }

  return (
    <ScrollTextContainer className='w-60 text-sm'>
      <ScrollTextRow
        baseVelocity={20}
        direction={1}
        isPlaying={isPlaying}
      >
        {currentEpisode.title}
      </ScrollTextRow>
    </ScrollTextContainer>
  )
}
