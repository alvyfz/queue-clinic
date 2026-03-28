import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools'
import { QueryClientProvider } from '@tanstack/react-query'
import appCss from '../styles.css?url'
import type { Metadata } from '@/types/seo.type'
import { queryClient } from '@/lib/query/client'
import { Providers } from '@/providers/providers'
import { GlobalNotFound } from '@/components/errors/global-not-found'
import { GlobalError } from '@/components/errors/global-error'

import { defaultMetadata, generateMetaTags } from '@/lib/seo/meta'

export const Route = createRootRoute({
  // beforeLoad: async () => {
  //   const user = await getUser()
  //   return { user }
  // },
  // loader: async () => {
  //   const contents = await getContentLanding()
  //   return { contents }
  // },
  // staleTime: 1000 * 60 * 60 * 12,
  head: () => {
    const meta = generateMetaTags(defaultMetadata as Metadata)
    return {
      meta,
      links: [
        {
          rel: 'stylesheet',
          href: appCss,
        },
        {
          rel: 'canonical',
          href: defaultMetadata.url,
        },
      ],
    }
  },
  notFoundComponent: GlobalNotFound,
  errorComponent: (props) => <GlobalError {...props} />,
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  // const { user } = Route.useRouteContext()
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-background text-foreground min-h-dvh font-sans">
        <QueryClientProvider client={queryClient}>
          <Providers>
            {children}
            <TanStackDevtools
              config={{
                position: 'bottom-right',
              }}
              plugins={[
                {
                  name: 'Tanstack Router',
                  render: <TanStackRouterDevtoolsPanel />,
                },
                {
                  name: 'TanStack Query',
                  render: <ReactQueryDevtoolsPanel />,
                },
              ]}
            />
            <Scripts />
          </Providers>
        </QueryClientProvider>
      </body>
    </html>
  )
}
