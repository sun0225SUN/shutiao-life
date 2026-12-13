import { SeekButton, Tooltip } from '@vidstack/react'
import { SeekBackward15Icon, SeekForward15Icon } from '@vidstack/react/icons'
import { useTranslation } from 'react-i18next'
import { cn } from '@/shared/lib/cn'

export function SeekForward({ className }: { className?: string }) {
  const { t } = useTranslation()

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <SeekButton
          className='relative inline-flex size-8 cursor-pointer items-center justify-center rounded-md ring-sky-400 outline-none ring-inset hover:bg-white/20 aria-hidden:hidden data-[focus]:ring-4'
          seconds={15}
          data-umami-event='seek-forward'
        >
          <SeekForward15Icon className={cn('size-8', className)} />
        </SeekButton>
      </Tooltip.Trigger>
      <Tooltip.Content
        className='fade-out slide-out-to-bottom-2 data-visible:fade-in data-visible:slide-in-from-bottom-4 parent-data-[open]:hidden animate-out data-[visible]:animate-in z-10 rounded-sm bg-black/90 px-2 py-0.5 text-sm font-medium text-white'
        placement='top'
      >
        {t('player.seekForward')}
      </Tooltip.Content>
    </Tooltip.Root>
  )
}

export function SeekBackward({ className }: { className?: string }) {
  const { t } = useTranslation()

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        <SeekButton
          className='relative inline-flex size-8 cursor-pointer items-center justify-center rounded-md ring-sky-400 outline-none ring-inset hover:bg-white/20 aria-hidden:hidden data-[focus]:ring-4'
          seconds={-15}
          data-umami-event='seek-backward'
        >
          <SeekBackward15Icon className={cn('size-8', className)} />
        </SeekButton>
      </Tooltip.Trigger>
      <Tooltip.Content
        className='fade-out slide-out-to-bottom-2 data-visible:fade-in data-visible:slide-in-from-bottom-4 parent-data-[open]:hidden animate-out data-[visible]:animate-in z-10 rounded-sm bg-black/90 px-2 py-0.5 text-sm font-medium text-white'
        placement='top'
      >
        {t('player.seekBackward')}
      </Tooltip.Content>
    </Tooltip.Root>
  )
}
