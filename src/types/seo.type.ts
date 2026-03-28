export type Metadata = {
  title:
    | string
    | {
        default: string
        template: string
      }
  description: string
  siteName?: string
  keywords?: Array<string>
  url: string | URL
  author?: string
  viewport?: string
  canonical?: string | URL
  image?: string

  robots?: string
}
