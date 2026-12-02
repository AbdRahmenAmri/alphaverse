import localFont from 'next/font/local'

export const inter = localFont({
  src: './inter-latin.woff2',
  variable: '--font-inter',
  weight: '100 900',
})

export const instrumentSans = localFont({
  src: './instrument-sans-latin.woff2',
  variable: '--font-instrument-sans',
  weight: '400 700',
})
