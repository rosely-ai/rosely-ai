import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Rosely AI — Create AI Companions & Virtual Influencers' },
      { name: 'description', content: 'Rosely AI is an AI social media platform to create AI companions, chat in real time, generate AI images and videos, and connect through Telegram.' },
      { name: 'theme-color', content: '#08070d' },
      { property: 'og:title', content: 'Rosely AI — Create Someone the World Remembers' },
      { property: 'og:description', content: 'Create, customize, chat with, and share AI companions and virtual influencers.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: '/images/rosely-platform.png' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700&family=Syne:wght@500;600;700;800&display=swap' },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: ReactNode }) {
  return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>
}
