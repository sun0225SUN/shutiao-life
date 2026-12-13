import type { PodcastRSSInfo } from '@/entities/podcast'
import { PodcastAside } from './aside'
import { PodcastInfo } from './info'

interface PodcastLayoutProps {
  podcastInfo: PodcastRSSInfo
  children: React.ReactNode
}

export function PodcastLayout({ podcastInfo, children }: PodcastLayoutProps) {
  return (
    <>
      <div className='hidden md:fixed md:inset-0 md:flex md:overflow-hidden'>
        <aside className='border-border flex h-full w-16 shrink-0 flex-col overflow-y-auto overscroll-y-contain border-r'>
          <PodcastAside />
        </aside>
        <section className='border-border flex h-full shrink-0 flex-col overflow-y-auto overscroll-y-contain border-r md:w-80 lg:w-96'>
          <PodcastInfo podcastInfo={podcastInfo} />
        </section>
        <main
          id='main-scroll-container'
          className='flex h-full flex-1 flex-col overflow-y-auto overscroll-y-contain pb-28'
        >
          {children}
        </main>
      </div>

      <div className='flex min-h-screen flex-col md:hidden'>
        <PodcastInfo podcastInfo={podcastInfo} />
        <div className='flex-1 pb-28'>{children}</div>
      </div>
    </>
  )
}
