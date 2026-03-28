import type { Metadata } from '@/types/seo.type'

export function generateMetaTags(
  metadata: Metadata,
): Array<
  React.DetailedHTMLProps<
    React.MetaHTMLAttributes<HTMLMetaElement>,
    HTMLMetaElement
  >
> {
  const { title, description, image } = metadata
  const pageTitle = typeof title === 'string' ? title : title.default

  const metaTags = [
    // --- Basic Meta Tags ---
    {
      title: pageTitle,
    },
    {
      name: 'description',
      content: description,
    },
    {
      charSet: 'utf-8',
    },
    {
      name: 'viewport',
      content: metadata.viewport || 'width=device-width, initial-scale=1',
    },
    metadata.keywords && metadata.keywords.length
      ? {
          name: 'keywords',
          content: metadata.keywords.join(', '),
        }
      : null,
    {
      name: 'robots',
      content: metadata.robots || 'index,follow',
    },
    // --- Open Graph Meta Tags ---
    {
      property: 'og:title',
      content: pageTitle,
    },
    {
      property: 'og:site_name',
      content: metadata.siteName || 'Antrian Klinik',
    },
    { property: 'og:locale', content: 'id_ID' },
    {
      property: 'og:description',
      content: description,
    },
    {
      property: 'og:type',
      content: 'website',
    },
    { property: 'og:url', content: metadata.url },
    {
      property: 'og:image',
      content: image || '',
    },
    {
      property: 'og:image:type',
      content: 'image/png',
    },
    {
      property: 'og:image:width',
      content: '300',
    },
    {
      property: 'og:image:height',
      content: '300',
    },
    // --- Twitter Card Meta Tags ---
    {
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      name: 'twitter:title',
      content: pageTitle,
    },
    {
      name: 'twitter:description',
      content: description,
    },
    {
      name: 'twitter:image',
      content: image || '',
    },
    metadata.canonical
      ? {
          rel: 'canonical',
          href: String(metadata.canonical),
        }
      : null,
  ]

  return metaTags.filter(Boolean) as Array<
    React.DetailedHTMLProps<
      React.MetaHTMLAttributes<HTMLMetaElement>,
      HTMLMetaElement
    >
  >
}

export const siteUrl = import.meta.env.VITE_BASE_URL

export const defaultMetadata = {
  url: siteUrl,
  title: {
    default: 'Antrian Klinik - Solusi Kebutuhan Interior Anda',
    template: '%s | Antrian Klinik',
  },
  description:
    'Temukan berbagai macam kebutuhan interior berkualitas tinggi untuk rumah dan kantor Anda. Dari furnitur hingga dekorasi, kami menyediakan produk terbaik dengan harga bersaing.',
  keywords: [
    'interior',
    'furnitur',
    'dekorasi rumah',
    'desain interior',
    'perabotan',
    'jual furnitur',
  ],
  author: 'Antrian Klinik',
  viewport: 'width=device-width, initial-scale=1.0',
  image: `${siteUrl}/logo192.png`,
  canonical: siteUrl,
  alternates: {
    'id-ID': siteUrl,
    'en-US': siteUrl,
  },
}

/**
 * Metadata spesifik untuk halaman-halaman statis.
 * Kunci objek adalah path URL dari halaman tersebut.
 */
export const staticPageMetadata = {
  '/': {
    ...defaultMetadata,
    url: siteUrl,
  },
  '/admin': {
    ...defaultMetadata,
    url: `${siteUrl}/admin`,
    title: 'Dashboard Admin | Interior Store',
    description: 'Halaman manajemen untuk admin Interior Store.',
    robots: 'noindex, nofollow',
  },
  '/about': {
    ...defaultMetadata,
    url: `${siteUrl}/about`,

    title: 'Tentang Kami | Interior Store',
    description:
      'Pelajari lebih lanjut tentang sejarah, visi, dan misi Interior Store dalam menyediakan solusi interior terbaik.',
    canonical: `${siteUrl}/about`,
  },
  '/contact': {
    ...defaultMetadata,
    url: `${siteUrl}/contact`,

    title: 'Hubungi Kami',
    description:
      'Hubungi tim Interior Store untuk pertanyaan, dukungan pelanggan, atau kerjasama bisnis.',
    canonical: `${siteUrl}/contact`,
  },
  '/terms-of-service': {
    ...defaultMetadata,
    url: `${siteUrl}/terms-of-service`,

    title: 'Syarat dan Ketentuan | Interior Store',
    description: 'Baca syarat dan ketentuan layanan dari Interior Store.',
    robots: 'noindex, follow',
    canonical: `${siteUrl}/terms-of-service`,
  },
  '/privacy-policy': {
    ...defaultMetadata,
    url: `${siteUrl}/privacy-policy`,

    title: 'Kebijakan Privasi | Interior Store',
    description: 'Pahami bagaimana kami melindungi dan mengelola data Anda.',
    robots: 'noindex, follow',
    canonical: `${siteUrl}/privacy-policy`,
  },
  '/checkout': {
    ...defaultMetadata,
    url: `${siteUrl}/checkout`,

    title: 'Checkout | Interior Store',
    description:
      'Proses pembayaran dan pengiriman untuk pesanan Anda di Interior Store.',
    canonical: `${siteUrl}/checkout`,
  },
  '/checkout/cart': {
    ...defaultMetadata,
    url: `${siteUrl}/checkout/cart`,

    title: 'Keranjang Belanja | Interior Store',
    description:
      'Lihat dan perbarui item-item dalam keranjang belanja Anda sebelum checkout.',
    canonical: `${siteUrl}/checkout/cart`,
  },
  '/checkout/payment': {
    ...defaultMetadata,
    url: `${siteUrl}/checkout/payment`,

    title: 'Pembayaran | Interior Store',
    description: 'Pilih metode pembayaran dan selesaikan proses checkout.',
    canonical: `${siteUrl}/checkout/payment`,
  },
  '/account': {
    ...defaultMetadata,
    url: `${siteUrl}/account`,

    title: 'Akun | Interior Store',
    description: 'Manajemen akun dan pengaturan profil pengguna.',
    canonical: `${siteUrl}/account`,
  },
  '/account/orders': {
    ...defaultMetadata,
    url: `${siteUrl}/account/orders`,

    title: 'Pesanan | Interior Store',
    description: 'Lihat dan manajemen pesanan Anda di Interior Store.',
    canonical: `${siteUrl}/account/orders`,
  },
  '/account/address': {
    ...defaultMetadata,
    url: `${siteUrl}/account/address`,

    title: 'Alamat | Interior Store',
    description:
      'Kelola daftar alamat pengiriman Anda untuk mempercepat proses checkout.',
    canonical: `${siteUrl}/account/address`,
  },
}
