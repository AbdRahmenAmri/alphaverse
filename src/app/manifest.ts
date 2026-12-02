import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AlphaVerse',
    short_name: 'AlphaVerse',
    description: 'Custom apps, business tools and ongoing hosting and maintenance from AlphaVerse.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fcfcfe',
    theme_color: '#fcfcfe',
    icons: [
      {
        src: '/icon.png',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  }
}
