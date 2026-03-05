import {
  HeadContent,
  Scripts,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import appCss from '../styles.css?url'

import type { QueryClient } from '@tanstack/react-query'
import { Toaster } from '@/components/ui/sonner'
import { ThemeProvider } from 'next-themes'
import { authMiddleware } from '@/server/functions/auth'

interface MyRouterContext {
  queryClient: QueryClient
}

const scripts: React.DetailedHTMLProps<
  React.ScriptHTMLAttributes<HTMLScriptElement>,
  HTMLScriptElement
>[] = []

if (import.meta.env.VITE_INSTRUMENTATION_SCRIPT_SRC) {
  scripts.push({
    src: import.meta.env.VITE_INSTRUMENTATION_SCRIPT_SRC,
    type: 'module',
  })
}

// Structured data for organization (SEO)
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AlphaVerse',
  description:
    'Premium software development agency specializing in web development, mobile apps, cloud solutions, and AI integration.',
  url: 'https://alphaverse.dev',
  logo: 'https://alphaverse.dev/logo.png',
  sameAs: [
    'https://twitter.com/alphaverse',
    'https://linkedin.com/company/alphaverse',
    'https://github.com/alphaverse',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-555-123-4567',
    contactType: 'sales',
    availableLanguage: ['English'],
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '123 Innovation Drive, Suite 400',
    addressLocality: 'San Francisco',
    addressRegion: 'CA',
    postalCode: '94105',
    addressCountry: 'US',
  },
}

// Structured data for services
const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: [
    {
      '@type': 'Service',
      name: 'Web Development',
      description:
        'Custom web applications built with modern frameworks and best practices.',
    },
    {
      '@type': 'Service',
      name: 'Mobile App Development',
      description:
        'Native and cross-platform mobile applications for iOS and Android.',
    },
    {
      '@type': 'Service',
      name: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure and DevOps solutions.',
    },
    {
      '@type': 'Service',
      name: 'AI Integration',
      description:
        'Machine learning and AI-powered features for your applications.',
    },
  ],
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  loader: async () => {
    const { currentUser } = await authMiddleware()

    return {
      currentUser,
    }
  },
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'AlphaVerse | Premium Software Development Agency',
      },
      {
        name: 'description',
        content:
          'AlphaVerse is a premium software development agency specializing in web development, mobile apps, cloud solutions, and AI integration. Transform your business with cutting-edge technology.',
      },
      {
        name: 'keywords',
        content:
          'software development, web development, mobile apps, cloud solutions, AI integration, custom software, digital transformation',
      },
      {
        name: 'author',
        content: 'AlphaVerse',
      },
      {
        name: 'robots',
        content: 'index, follow',
      },
      // Open Graph tags
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:title',
        content: 'AlphaVerse | Premium Software Development Agency',
      },
      {
        property: 'og:description',
        content:
          'Transform your business with cutting-edge software solutions. Web development, mobile apps, cloud infrastructure, and AI integration.',
      },
      {
        property: 'og:image',
        content: 'https://alphaverse.dev/og-image.jpg',
      },
      {
        property: 'og:url',
        content: 'https://alphaverse.dev',
      },
      {
        property: 'og:site_name',
        content: 'AlphaVerse',
      },
      // Twitter Card tags
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: 'AlphaVerse | Premium Software Development Agency',
      },
      {
        name: 'twitter:description',
        content:
          'Transform your business with cutting-edge software solutions.',
      },
      {
        name: 'twitter:image',
        content: 'https://alphaverse.dev/og-image.jpg',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      // Google Fonts - Instrument Sans + Inter
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Instrument+Sans:wght@400;500;600;700&display=swap',
      },
      {
        rel: 'canonical',
        href: 'https://alphaverse.dev',
      },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: '/favicon.svg',
      },
    ],
    scripts: [
      ...scripts,
      {
        type: 'application/ld+json',
        children: JSON.stringify(organizationSchema),
      },
      {
        type: 'application/ld+json',
        children: JSON.stringify(servicesSchema),
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
