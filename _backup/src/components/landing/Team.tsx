'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Linkedin, Twitter, Github } from 'lucide-react'

const team = [
  {
    name: 'Sarah Chen',
    role: 'CEO & Co-Founder',
    bio: 'Former Google engineer with 15+ years building scalable systems.',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO & Co-Founder',
    bio: 'Ex-Amazon architect specializing in distributed systems and AI.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    social: { linkedin: '#', twitter: '#', github: '#' },
  },
  {
    name: 'Elena Rodriguez',
    role: 'Head of Design',
    bio: 'Award-winning designer who led product design at Figma.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    social: { linkedin: '#', twitter: '#' },
  },
  {
    name: 'David Kim',
    role: 'Lead Engineer',
    bio: 'Full-stack expert with a passion for clean, maintainable code.',
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    social: { linkedin: '#', github: '#' },
  },
  {
    name: 'Aisha Patel',
    role: 'AI/ML Lead',
    bio: 'PhD in Machine Learning, previously at OpenAI research team.',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
    social: { linkedin: '#', twitter: '#', github: '#' },
  },
  {
    name: 'James Wilson',
    role: 'DevOps Lead',
    bio: 'Cloud infrastructure specialist with AWS and GCP certifications.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
    social: { linkedin: '#', github: '#' },
  },
]

export function Team() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="team"
      className="py-24 lg:py-32 bg-white relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-indigo-100/50 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium mb-6">
            Our Team
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 font-['Instrument_Sans'] tracking-tight">
            Meet the{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              experts
            </span>
          </h2>
          <p className="mt-6 text-xl text-slate-600 leading-relaxed">
            A diverse team of engineers, designers, and strategists united by a
            passion for building exceptional software.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="bg-slate-50 rounded-3xl p-6 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
                {/* Image */}
                <div className="relative mb-6">
                  <div className="w-32 h-32 mx-auto rounded-2xl overflow-hidden ring-4 ring-white shadow-lg">
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.role} at AlphaVerse`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  {/* Status Indicator */}
                  <div className="absolute bottom-0 right-1/2 translate-x-1/2 translate-y-1/2 w-6 h-6 rounded-full bg-green-500 border-4 border-white" />
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-slate-900 font-['Instrument_Sans']">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium mt-1">
                    {member.role}
                  </p>
                  <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                    {member.bio}
                  </p>

                  {/* Social Links */}
                  <div className="flex items-center justify-center gap-3 mt-5">
                    {member.social.linkedin && (
                      <a
                        href={member.social.linkedin}
                        className="w-9 h-9 rounded-full bg-slate-100 hover:bg-blue-100 flex items-center justify-center text-slate-500 hover:text-blue-600 transition-colors"
                        aria-label={`${member.name}'s LinkedIn profile`}
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {member.social.twitter && (
                      <a
                        href={member.social.twitter}
                        className="w-9 h-9 rounded-full bg-slate-100 hover:bg-sky-100 flex items-center justify-center text-slate-500 hover:text-sky-500 transition-colors"
                        aria-label={`${member.name}'s Twitter profile`}
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    )}
                    {member.social.github && (
                      <a
                        href={member.social.github}
                        className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 transition-colors"
                        aria-label={`${member.name}'s GitHub profile`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Join Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white">
            <div className="text-left">
              <p className="font-semibold">Want to join our team?</p>
              <p className="text-slate-400 text-sm">
                We're always looking for talented people.
              </p>
            </div>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-xl bg-white text-slate-900 font-medium hover:bg-slate-100 transition-colors"
            >
              View Openings
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
