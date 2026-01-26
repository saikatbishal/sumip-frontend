import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Footer } from '../components'

const eventImages = [
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=600&fit=crop',
  'https://images.unsplash.com/photo-1496024840928-4c417adf211d?w=400&h=600&fit=crop',
]

const brands = ['MERCURY', 'Retool', 'remote', 'ARC', 'Raycast', 'runway']
const fullMoonImage = `${import.meta.env.BASE_URL}partyingunderfullmoon.png`

export default function BeachEventsPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const imageY1 = useTransform(scrollYProgress, [0, 1], [50, -50])
  const imageY2 = useTransform(scrollYProgress, [0, 1], [-30, 30])

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      {/* Brands Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="border-b border-gray-100 py-4 overflow-hidden"
      >
        <div className="flex items-center justify-center gap-12">
          {brands.map((brand) => (
            <span key={brand} className="text-sm text-gray-400 font-medium whitespace-nowrap">
              {brand}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Main Content */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-black leading-tight mb-6">
                Together, let's
                <br />
                make this
                <br />
                summer
                <br />
                unforgettable!
                <br />
                with <span className="text-emerald-400">ultimate</span>
                <br />
                <span className="text-emerald-400">summer party</span>
                <br />
                experience!
              </h1>

              <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
                Our passion for creating colorful and energetic summer parties means every event is a
                masterpiece of fun. Get ready for a season filled with vivid memories and vibrant
                celebrations.
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full text-sm font-medium"
              >
                Learn more
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>
            </motion.div>

            {/* Right Content - Event Cards */}
            <div className="relative">
              {/* Event Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-emerald-50 rounded-3xl p-6 mb-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400" />
                    <div className="w-2 h-2 rounded-full bg-emerald-300" />
                    <div className="w-2 h-2 rounded-full bg-emerald-200" />
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-3 py-1 bg-emerald-400 rounded-full flex items-center justify-center"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="3"/>
                        <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
                      </svg>
                    </motion.button>
                    <motion.button
                      whileHover={{ x: 3 }}
                      className="px-3 py-1 bg-white rounded-full text-xs font-medium"
                    >
                      Join →
                    </motion.button>
                  </div>
                </div>

                <div className="flex -space-x-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-orange-300 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-pink-300 border-2 border-white" />
                  <div className="w-8 h-8 rounded-full bg-blue-300 border-2 border-white" />
                </div>

                <p className="text-xs text-emerald-600 mb-2">Plan start from 26 december, 2024</p>
                <h3 className="text-2xl font-semibold text-black mb-1">Beach Volleyball</h3>
                <p className="text-lg text-black flex items-center gap-2">
                  with expert team
                  <span className="text-emerald-500">📈</span>
                </p>
              </motion.div>

              {/* Image Gallery */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="group mt-12"
              >
                <div className="relative h-72 w-full">
                  {/* Back image (bottom layer) */}
                  <motion.div
                    style={{ y: imageY1 }}
                    className="absolute top-8 left-8 w-56 h-56 rounded-2xl overflow-hidden transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:translate-x-0 group-hover:rotate-0 translate-y-2 translate-x-2 rotate-3 z-10 shadow-xl"
                  >
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      src={eventImages[1]}
                      alt="Beach party"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  {/* Front image (top layer) */}
                  <motion.div
                    style={{ y: imageY2 }}
                    className="absolute top-0 left-0 w-56 h-56 rounded-2xl overflow-hidden transition-all duration-500 ease-out group-hover:-translate-y-4 group-hover:-translate-x-4 group-hover:-rotate-6 z-20 shadow-2xl"
                  >
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      src={eventImages[0]}
                      alt="Summer event"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>

                <div className="flex items-center justify-between mt-4 text-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="text-sm">Summer events</span>
                    <span className="text-xs text-gray-400">2 / 30</span>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <div className="w-2 h-2 rounded-full bg-gray-300" />
                    <div className="w-2 h-2 rounded-full bg-gray-300" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-light text-center mb-16"
          >
            Upcoming <span className="text-emerald-500">Beach Events</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Sunset Beach Party', date: 'Jan 15, 2025', attendees: 120, image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=400&fit=crop' },
              { title: 'Full Moon Festival', date: 'Jan 28, 2025', attendees: 250, image: fullMoonImage },
              { title: 'Beach BBQ Bash', date: 'Feb 5, 2025', attendees: 80, image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300&h=400&fit=crop' },
            ].map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-black mb-2">{event.title}</h3>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{event.date}</span>
                    <span>{event.attendees} attending</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
