'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { ExternalLink, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const projects = [
  {
    title: 'FinFlow Dashboard',
    category: 'FinTech',
    description:
      'A comprehensive financial analytics platform processing $2B+ in transactions monthly.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    tags: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    stats: { metric: '40%', label: 'Faster reporting' },
    featured: true,
  },
  {
    title: 'MediCare Connect',
    category: 'Healthcare',
    description:
      'Telemedicine platform connecting 50,000+ patients with healthcare providers.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
    tags: ['React Native', 'Python', 'HIPAA Compliant'],
    stats: { metric: '98%', label: 'Patient satisfaction' },
    featured: true,
  },
  {
    title: 'ShopSmart AI',
    category: 'E-commerce',
    description:
      'AI-powered product recommendation engine increasing conversions by 35%.',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
    tags: ['Next.js', 'TensorFlow', 'Redis'],
    stats: { metric: '35%', label: 'Conversion increase' },
    featured: false,
  },
  {
    title: 'LogiTrack Pro',
    category: 'Logistics',
    description:
      'Real-time fleet management system tracking 10,000+ vehicles globally.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop',
    tags: ['Vue.js', 'Go', 'Kubernetes'],
    stats: { metric: '25%', label: 'Cost reduction' },
    featured: false,
  },
  {
    title: 'EduLearn Platform',
    category: 'EdTech',
    description:
      'Interactive learning platform serving 100,000+ students worldwide.',
    image:
      'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
    tags: ['React', 'Django', 'WebRTC'],
    stats: { metric: '4.9★', label: 'User rating' },
    featured: false,
  },
  {
    title: 'GreenEnergy Monitor',
    category: 'CleanTech',
    description:
      'IoT dashboard for renewable energy monitoring and optimization.',
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop',
    tags: ['Angular', 'Python', 'IoT'],
    stats: { metric: '20%', label: 'Energy savings' },
    featured: false,
  },
]

export function Portfolio() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <section
      id="portfolio"
      className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-gradient-to-b from-blue-100/30 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
            Our Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 font-['Instrument_Sans'] tracking-tight">
            Projects that{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              make an impact
            </span>
          </h2>
          <p className="mt-6 text-xl text-slate-600 leading-relaxed">
            From startups to enterprises, we've helped businesses across
            industries achieve their digital transformation goals.
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.category} project by AlphaVerse`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                {/* Category Badge */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-sm font-medium text-slate-700">
                  {project.category}
                </span>

                {/* Stats Badge */}
                <div className="absolute bottom-4 right-4 px-4 py-2 rounded-xl bg-white/90 backdrop-blur-sm">
                  <div className="text-xl font-bold text-slate-900">
                    {project.stats.metric}
                  </div>
                  <div className="text-xs text-slate-600">
                    {project.stats.label}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 font-['Instrument_Sans'] mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <button className="inline-flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  View Case Study
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.category} project by AlphaVerse`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
                <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded-full bg-white/90 text-xs font-medium text-slate-700">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900 font-['Instrument_Sans'] mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-blue-600">
                    {project.stats.metric}
                  </span>
                  <span className="text-slate-500">{project.stats.label}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-16"
        >
          <Button
            variant="outline"
            size="lg"
            className="px-8 h-14 rounded-2xl text-lg font-medium border-2 border-slate-200 hover:border-slate-300 hover:bg-white transition-all duration-300 group"
          >
            View All Projects
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
