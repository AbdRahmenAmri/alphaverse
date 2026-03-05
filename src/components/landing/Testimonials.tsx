'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef, useState } from 'react'
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      'AlphaVerse transformed our entire digital infrastructure. Their team delivered a platform that handles 10x our previous capacity while reducing operational costs by 40%.',
    author: 'Jennifer Martinez',
    role: 'CTO',
    company: 'FinFlow Technologies',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    logo: 'FinFlow',
  },
  {
    quote:
      "Working with AlphaVerse was a game-changer. They didn't just build an app—they became true partners in our mission to revolutionize healthcare access.",
    author: 'Dr. Robert Chen',
    role: 'Founder & CEO',
    company: 'MediCare Connect',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    logo: 'MediCare',
  },
  {
    quote:
      'The AI recommendation engine AlphaVerse built increased our conversion rate by 35% in the first quarter. Their technical expertise is unmatched.',
    author: 'Amanda Foster',
    role: 'VP of Product',
    company: 'ShopSmart',
    image:
      'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    logo: 'ShopSmart',
  },
  {
    quote:
      "From day one, AlphaVerse understood our vision. They delivered a fleet management system that's now tracking 10,000+ vehicles across 15 countries.",
    author: 'Michael Thompson',
    role: 'COO',
    company: 'LogiTrack Global',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face',
    rating: 5,
    logo: 'LogiTrack',
  },
]

const clientLogos = [
  'TechCorp',
  'Innovate Inc',
  'DataFlow',
  'CloudNine',
  'NextGen',
  'Quantum',
]

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeIndex, setActiveIndex] = useState(0)

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    )
  }

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white font-['Instrument_Sans'] tracking-tight">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              industry leaders
            </span>
          </h2>
          <p className="mt-6 text-xl text-slate-400 leading-relaxed">
            Don't just take our word for it. Here's what our clients have to say
            about working with us.
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 lg:p-12">
            {/* Quote Icon */}
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-8">
              <Quote className="w-7 h-7 text-blue-400" />
            </div>

            {/* Quote */}
            <motion.blockquote
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="text-2xl lg:text-3xl text-white font-medium leading-relaxed mb-10"
            >
              "{testimonials[activeIndex].quote}"
            </motion.blockquote>

            {/* Author */}
            <div className="flex items-center justify-between flex-wrap gap-6">
              <motion.div
                key={`author-${activeIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex items-center gap-4"
              >
                <img
                  src={testimonials[activeIndex].image}
                  alt={testimonials[activeIndex].author}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-white/20"
                />
                <div>
                  <div className="font-semibold text-white">
                    {testimonials[activeIndex].author}
                  </div>
                  <div className="text-slate-400 text-sm">
                    {testimonials[activeIndex].role},{' '}
                    {testimonials[activeIndex].company}
                  </div>
                </div>
              </motion.div>

              {/* Rating */}
              <div className="flex items-center gap-1">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-blue-500 w-8'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20"
        >
          <p className="text-center text-slate-500 text-sm mb-8">
            Trusted by innovative companies worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {clientLogos.map((logo, index) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="text-2xl font-bold text-slate-600 font-['Instrument_Sans'] tracking-tight"
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
