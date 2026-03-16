import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'AlphaVerse',
    short_name: 'AlphaVerse',
    description: 'AlphaVerse scales startups and businesses into the future through high-end engineering, stunning UI/UX, and smart innovation.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      {
        src: '/icon.png',
        sizes: 'any',
        type: 'image/png',
      },
    ],
  }
}
