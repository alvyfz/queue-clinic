import { createFileRoute, getRouteApi } from '@tanstack/react-router'

import type { Metadata } from '@/types/seo.type'
import { generateMetaTags, staticPageMetadata } from '@/lib/seo/meta'

const rootRouteApi = getRouteApi('__root__')

export const Route = createFileRoute('/')({
  head: () => {
    const homeMetadata = {
      ...staticPageMetadata['/'],
    }
    const meta = generateMetaTags(homeMetadata as Metadata)

    return {
      meta,
      links: [
        {
          rel: 'canonical',
          href: homeMetadata.url,
        },
      ],
    }
  },
  component: App,
})

function App() {
  const data = rootRouteApi.useLoaderData()

  return <div className="flex flex-col gap-4"></div>
}
