import { HeadContent, Scripts, useRouteContext } from '@tanstack/react-router'
import { ThemeProvider } from '@/features/change-theme'
import { env } from '@/shared/config/env'
import { site } from '@/shared/config/site'
import { Player } from '@/widgets/audio-player'
import { defaultLocale, isValidLocale } from '../i18n/config'
import { LanguageProvider } from '../providers/language-provider'
import { CommandMenu } from './command-menu'
import { NoiseBg } from './noise-bg'
import '../styles/view-transition.css'

export function RootDocument({ children }: { children: React.ReactNode }) {
  const context = useRouteContext({ from: '__root__' })
  const detectedLocaleRaw = context?.detectedLocale
  const detectedLocale =
    typeof detectedLocaleRaw === 'string' && isValidLocale(detectedLocaleRaw)
      ? detectedLocaleRaw
      : defaultLocale

  return (
    <html
      lang={detectedLocale}
      className={`theme-${site.themeColor}`}
      suppressHydrationWarning
    >
      <head>
        <HeadContent />
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: needed for theme initialization
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('vite-ui-theme') || 'dark';
                  const root = document.documentElement;
                  root.classList.remove('light', 'dark');
                  if (theme === 'system') {
                    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                    root.classList.add(systemTheme);
                  } else {
                    root.classList.add(theme);
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {env.VITE_UMAMI_SCRIPT && env.VITE_UMAMI_WEBSITE_ID && (
          <script
            defer
            src={env.VITE_UMAMI_SCRIPT}
            data-website-id={env.VITE_UMAMI_WEBSITE_ID}
          />
        )}
      </head>
      <body suppressHydrationWarning>
        <LanguageProvider language={detectedLocale}>
          <ThemeProvider
            defaultTheme='system'
            storageKey='vite-ui-theme'
          >
            {children}
            <Player />
            <CommandMenu />
            <NoiseBg />
          </ThemeProvider>
        </LanguageProvider>
        <Scripts />
      </body>
    </html>
  )
}
