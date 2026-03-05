'use client'

import { motion } from 'motion/react'
import { useInView } from 'motion/react'
import { useRef } from 'react'
import { Calendar, Clock, ArrowRight, User } from 'lucide-react'
import { Button } from '@/components/ui/button'

const posts = [
  {
    title: 'The Future of AI in Enterprise Software Development',
    excerpt:
      'How artificial intelligence is reshaping the way we build and deploy enterprise applications, from code generation to automated testing.',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
    category: 'AI & Machine Learning',
    author: 'Sarah Chen',
    authorImage:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face',
    date: 'Dec 15, 2024',
    readTime: '8 min read',
    featured: true,
  },
  {
    title: 'Building Scalable Microservices with Kubernetes',
    excerpt:
      'A comprehensive guide to designing and deploying microservices architecture that can handle millions of requests.',
    image:
      'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=500&fit=crop',
    category: 'Cloud & DevOps',
    author: 'James Wilson',
    authorImage:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    date: 'Dec 10, 2024',
    readTime: '12 min read',
    featured: false,
  },
  {
    title: 'React Server Components: A Deep Dive',
    excerpt:
      'Understanding the paradigm shift in React development and how server components improve performance.',
    image:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop',
    category: 'Web Development',
    author: 'David Kim',
    authorImage:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    date: 'Dec 5, 2024',
    readTime: '10 min read',
    featured: false,
  },
  {
    title: 'Designing for Accessibility: Beyond Compliance',
    excerpt:
      'Why accessibility should be a core design principle, not an afterthought, and how to implement it effectively.',
    image:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800&h=500&fit=crop',
    category: 'Design',
    author: 'Elena Rodriguez',
    authorImage:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
    date: 'Nov 28, 2024',
    readTime: '6 min read',
    featured: false,
  },
]

export function Blog() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const featuredPost = posts.find((p) => p.featured)
  const otherPosts = posts.filter((p) => !p.featured)

  return (
    <section
      id="blog"
      className="py-24 lg:py-32 bg-slate-50 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16"
        >
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
              Our Blog
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 font-['Instrument_Sans'] tracking-tight">
              Insights &{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                thought leadership
              </span>
            </h2>
            <p className="mt-4 text-xl text-slate-600 max-w-2xl">
              Stay ahead with our latest articles on technology, design, and
              digital transformation.
            </p>
          </div>
          <Button
            variant="outline"
            className="px-6 h-12 rounded-xl font-medium border-2 border-slate-200 hover:border-slate-300 hover:bg-white transition-all duration-300 group shrink-0"
          >
            View All Articles
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Post */}
          {featuredPost && (
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="group lg:row-span-2"
            >
              <div className="h-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500">
                {/* Image */}
                <div className="relative h-72 lg:h-80 overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-500 text-white text-sm font-medium">
                    Featured
                  </span>
                  <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-sm font-medium text-slate-700">
                    {featuredPost.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 font-['Instrument_Sans'] mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                    {featuredPost.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-6 text-lg">
                    {featuredPost.excerpt}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                      <img
                        src={featuredPost.authorImage}
                        alt={featuredPost.author}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-medium text-slate-900">
                          {featuredPost.author}
                        </div>
                        <div className="text-sm text-slate-500">
                          {featuredPost.date}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-slate-500">
                      <Clock className="w-4 h-4" />
                      {featuredPost.readTime}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Other Posts */}
          <div className="flex flex-col gap-6">
            {otherPosts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="group"
              >
                <div className="flex gap-5 bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all duration-300">
                  {/* Thumbnail */}
                  <div className="w-32 h-32 shrink-0 rounded-xl overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                        {post.category}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 font-['Instrument_Sans'] mt-1 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
