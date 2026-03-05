'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Globe, Smartphone, Cloud, Brain, ArrowUpRight } from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description:
      'Custom web applications built with modern frameworks like React, Next.js, and Vue. Scalable, performant, and beautiful.',
    features: [
      'Progressive Web Apps',
      'E-commerce Platforms',
      'SaaS Applications',
      'API Development',
    ],
    color: 'blue',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'Native and cross-platform mobile applications for iOS and Android that users love to use.',
    features: ['React Native', 'Flutter', 'iOS Native', 'Android Native'],
    color: 'violet',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description:
      'Scalable cloud infrastructure and DevOps solutions that grow with your business.',
    features: ['AWS & Azure', 'Kubernetes', 'CI/CD Pipelines', 'Microservices'],
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Brain,
    title: 'AI Integration',
    description:
      'Machine learning and AI-powered features that give your applications a competitive edge.',
    features: [
      'LLM Integration',
      'Computer Vision',
      'Predictive Analytics',
      'Chatbots',
    ],
    color: 'amber',
    gradient: 'from-amber-500 to-orange-500',
  },
]

const colorClasses = {
  blue: {
    bg: 'bg-blue-50',
    iconBg: 'bg-blue-100',
    icon: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-700',
  },
  violet: {
    bg: 'bg-violet-50',
    iconBg: 'bg-violet-100',
    icon: 'text-violet-600',
    badge: 'bg-violet-100 text-violet-700',
  },
  emerald: {
    bg: 'bg-emerald-50',
    iconBg: 'bg-emerald-100',
    icon: 'text-emerald-600',
    badge: 'bg-emerald-100 text-emerald-700',
  },
  amber: {
    bg: 'bg-amber-50',
    iconBg: 'bg-amber-100',
    icon: 'text-amber-600',
    badge: 'bg-amber-100 text-amber-700',
  },
}

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="services"
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, black 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-sm font-medium mb-6">
            Our Services
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 font-['Instrument_Sans'] tracking-tight">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              build & scale
            </span>
          </h2>
          <p className="mt-6 text-xl text-slate-600 leading-relaxed">
            From initial concept to production deployment, we provide end-to-end
            development services tailored to your unique needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const colors =
              colorClasses[service.color as keyof typeof colorClasses]
            const Icon = service.icon

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white rounded-3xl border border-slate-200 p-8 lg:p-10 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl ${colors.iconBg} flex items-center justify-center mb-6`}
                >
                  <Icon className={`w-7 h-7 ${colors.icon}`} />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-slate-900 font-['Instrument_Sans'] mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${colors.badge}`}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Learn More Link */}
                <button className="inline-flex items-center gap-2 text-slate-900 font-medium group/link">
                  Learn more
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </button>

                {/* Gradient Border on Hover */}
                <div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl`}
                />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
