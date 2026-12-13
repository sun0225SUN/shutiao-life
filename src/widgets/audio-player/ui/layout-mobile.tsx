import { useSelector } from '@tanstack/react-store'
import { Controls } from '@vidstack/react'
import { getPlayerStore } from '@/features/play-episode'
import { cn } from '@/shared/lib/cn'
import { Play } from './play'
import styles from './player.module.css'
import { SeekBackward, SeekForward } from './seek'
import { Speed } from './speed'
import { CurrentTime, Duration } from './time-info'
import { TimeSliders } from './time-sliders'
import { Volume } from './volume'

export function PlayerLayoutMobile() {
  const playerStore = getPlayerStore()
  const currentEpisode = useSelector(
    playerStore,
    (state) => state.currentEpisode,
  )

  return (
    <Controls.Root
      className={cn(
        'flex w-full flex-col gap-4 px-4 py-3 md:hidden',
        styles.controls,
      )}
    >
      <Controls.Group className='flex h-full w-full items-center gap-2'>
        <CurrentTime className='text-xs' />
        <TimeSliders />
        <Duration className='text-xs' />
      </Controls.Group>

      {currentEpisode && (
        <div className='flex items-center justify-center'>
          <div className='line-clamp-1 overflow-hidden text-center text-sm font-medium'>
            {currentEpisode.title}
          </div>
        </div>
      )}

      <Controls.Group className='relative flex w-full items-center justify-between'>
        <div className='flex min-w-12 justify-start'>
          <Speed />
        </div>
        <div className='absolute left-1/2 flex -translate-x-1/2 items-center gap-6'>
          <SeekBackward className='size-8 text-neutral-500 active:scale-95 dark:text-neutral-400' />
          <Play
            tooltipPlacement='top'
            className='size-12'
          />
          <SeekForward className='size-8 text-neutral-500 active:scale-95 dark:text-neutral-400' />
        </div>
        <div className='flex min-w-12 justify-end'>
          <Volume />
        </div>
      </Controls.Group>
    </Controls.Root>
  )
}
