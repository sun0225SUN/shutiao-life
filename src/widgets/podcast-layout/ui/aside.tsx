import { GithubLogo } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { podcast } from '@/entities/podcast'
import { ThemeToggle } from '@/features/change-theme'

export function PodcastAside() {
  const { t } = useTranslation()

  return (
    <aside className='flex h-full flex-col items-center justify-between py-8'>
      <section className='sticky top-0 flex items-center gap-6 py-4 whitespace-nowrap [writing-mode:vertical-rl]'>
        <span className='text-muted-foreground font-mono'>
          {t('aside.hostedBy')}
        </span>
        <span className='flex gap-6 font-bold'>
          {podcast.hosts.map((host, hostIndex) => (
            <Fragment key={host.name}>
              {hostIndex !== 0 && (
                <span
                  aria-hidden='true'
                  className='text-muted-foreground'
                >
                  /
                </span>
              )}
              <Link
                to={host.link}
                target='_blank'
                className='cursor-pointer'
              >
                {host.name}
              </Link>
            </Fragment>
          ))}
        </span>
      </section>
      <section className='flex flex-col items-center gap-8'>
        <a
          href='https://github.com/shutiao-org/shutiao-life'
          target='_blank'
          className='cursor-pointer'
          rel='noopener'
          aria-label='GitHub'
        >
          <GithubLogo className='size-6' />
        </a>
        <ThemeToggle />
      </section>
    </aside>
  )
}
