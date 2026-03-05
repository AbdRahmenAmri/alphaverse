import { createFileRoute } from '@tanstack/react-router'
import {
  Navbar,
  Hero,
  Services,
  Portfolio,
  Team,
  Testimonials,
  Blog,
  Contact,
  Footer,
} from '@/components/landing'

export const Route = createFileRoute('/_public/')({
  component: Index,
})

function Index() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <Team />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </main>
  )
}
