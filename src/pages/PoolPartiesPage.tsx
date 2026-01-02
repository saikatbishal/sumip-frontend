import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Footer } from '../components'

const services = [
  {
    title: 'Cozy seating',
    description: 'Cozy seating with bean bags, blankets, and lounge chairs. Popcorn machine, candy bar, and classic movie snacks and much more.',
    image: '/loungeparty.png',
  },
  {
    title: 'Tropical vibes',
    description: 'Transform your venue into a tropical oasis. This plan includes: Exotic fruit buffet and tiki bar with professional bartenders. Live steel drums.',
    image: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=400&h=500&fit=crop',
  },
]

export default function PoolPartiesPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], [0, -100])
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, 5])

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-pink-50/50 via-white to-white">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-light text-black leading-tight max-w-4xl mx-auto">
              We make waves of fun & joy for your next summer
              we work on soiree sanctuary, dive into the season's
              hottest and <span className="text-cyan-500">unforgettable adventures</span>!
            </h1>
          </motion.div>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex justify-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-600 shadow-sm">
              <span className="text-orange-400">⚙</span>
              <span>Brightness-dreams</span>
              <span className="text-gray-400">→</span>
              <span className="text-pink-400">✦</span>
            </div>
          </motion.div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8 items-start">
            {/* Service Cards */}
            <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
              {services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.2 }}
                  className="group"
                >
                  <div className="relative rounded-2xl overflow-hidden mb-4 aspect-[4/3]">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-black">{service.title}</h3>
                    <motion.span
                      whileHover={{ x: 5 }}
                      className="text-gray-400 cursor-pointer"
                    >
                      →
                    </motion.span>
                  </div>
                  <p className="text-sm text-gray-500 leading-relaxed">{service.description}</p>
                </motion.div>
              ))}

              {/* View All Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="flex items-center justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 px-6 py-3 bg-gray-100 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-orange-200 border-2 border-white" />
                    <div className="w-8 h-8 rounded-full bg-pink-200 border-2 border-white" />
                  </div>
                  View all
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </motion.button>
              </motion.div>
            </div>

            {/* Large Feature Image */}
            <motion.div
              style={{ y: imageY, rotate: imageRotate }}
              className="relative hidden lg:block"
            >
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="rounded-3xl overflow-hidden shadow-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1526976668912-1a811878dd37?w=500&h=700&fit=crop"
                  alt="Pool party fun"
                  className="w-full h-[500px] object-cover"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="absolute bottom-6 right-6 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-black shadow-lg"
                >
                  Virtual tour →
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-light text-center mb-16"
          >
            Everything you need for the <span className="text-cyan-500">perfect pool party</span>
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🎵', title: 'Music & DJ', desc: 'Professional DJs and sound systems' },
              { icon: '🍹', title: 'Drinks & Bar', desc: 'Full bar service with mixologists' },
              { icon: '🎨', title: 'Decorations', desc: 'Custom themed decorations' },
              { icon: '📸', title: 'Photography', desc: 'Professional event photographers' },
              { icon: '🏊', title: 'Pool Games', desc: 'Inflatables and water activities' },
              { icon: '🍔', title: 'Catering', desc: 'Gourmet food and snacks' },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="p-6 bg-gray-50 rounded-2xl"
              >
                <span className="text-3xl mb-4 block">{feature.icon}</span>
                <h3 className="font-semibold text-black mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
