import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { Footer } from '../components'
import { useAppDispatch, useAppSelector } from '../store'
import { openPaymentModal } from '../store/slices/paymentSlice'
import type { Package } from '../store/slices/paymentSlice'

const vipPackages: (Package & { features: string[]; popular?: boolean; color: string; borderColor: string; accentColor: string })[] = [
  {
    id: 'splash',
    name: 'Splash',
    price: 2999,
    priceFormatted: '$2,999',
    features: ['Private cabana', 'Premium bar access', 'Personal butler', 'VIP parking'],
    color: 'from-sky-100 to-cyan-100',
    borderColor: 'border-cyan-200',
    accentColor: 'text-cyan-600',
  },
  {
    id: 'wave',
    name: 'Wave',
    price: 5999,
    priceFormatted: '$5,999',
    features: ['Luxury villa', 'Unlimited premium drinks', 'Chef on-demand', 'Helicopter transfer', 'Spa access'],
    popular: true,
    color: 'from-teal-400 to-cyan-500',
    borderColor: 'border-teal-300',
    accentColor: 'text-white',
  },
  {
    id: 'paradise',
    name: 'Paradise',
    price: 12999,
    priceFormatted: '$12,999',
    features: ['Private island access', 'Personal yacht', '24/7 concierge', 'Celebrity DJ', 'Fireworks show'],
    color: 'from-emerald-100 to-teal-100',
    borderColor: 'border-emerald-200',
    accentColor: 'text-emerald-600',
  },
]

export default function VIPExperiencePage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const image1Y = useTransform(scrollYProgress, [0, 1], [0, 100])
  const image2Y = useTransform(scrollYProgress, [0, 1], [0, -100])
  const image1Rotate = useTransform(scrollYProgress, [0, 1], [-5, 5])
  const image2Rotate = useTransform(scrollYProgress, [0, 1], [5, -5])

  const handleSelectPackage = (pkg: typeof vipPackages[0]) => {
    if (!isAuthenticated) {
      // Redirect to login if not authenticated
      navigate('/login')
      return
    }

    // Open payment modal
    dispatch(openPaymentModal({
      id: pkg.id,
      name: pkg.name,
      price: pkg.price,
      priceFormatted: pkg.priceFormatted,
      features: pkg.features,
      popular: pkg.popular,
    }))
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-white">
      {/* Testimonial Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          {/* Brand Icon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-8"
          >
            <span className="text-xl font-bold">☀ runway</span>
          </motion.div>

          {/* Quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-8"
          >
            <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
              " With our combined expertise and passion for celebration, we
              promise to deliver a summer party that's <span className="text-cyan-500">not just an event</span>, a
              vibrant memory etched in the warmth of the sun. "
            </p>
          </motion.blockquote>

          {/* Author */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-3"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face"
                alt="Trisha Woodward"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <p className="font-semibold text-black">Trisha Woodward</p>
              <p className="text-sm text-gray-500">Co-founder at runway</p>
            </div>
          </motion.div>

          {/* Dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex justify-center gap-2 mt-8"
          >
            <div className="w-2 h-2 rounded-full bg-black" />
            <div className="w-2 h-2 rounded-full bg-gray-300" />
            <div className="w-2 h-2 rounded-full bg-gray-300" />
          </motion.div>
        </div>
      </section>

      {/* Large Brand Text with Images */}
      <section className="relative py-32 px-6 overflow-hidden">
        {/* Floating Images */}
        <motion.div
          style={{ y: image1Y, rotate: image1Rotate }}
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute left-[10%] top-1/2 -translate-y-1/2 w-64 h-80 rounded-3xl overflow-hidden shadow-2xl z-10 hidden lg:block"
        >
          <img
            src="https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=400&h=500&fit=crop"
            alt="Pool party"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <motion.div
          style={{ y: image2Y, rotate: image2Rotate }}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute right-[10%] top-1/3 w-48 h-64 rounded-3xl overflow-hidden shadow-2xl z-10 hidden lg:block"
        >
          <img
            src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=500&fit=crop"
            alt="Summer fun"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Large Text */}
        <div className="max-w-7xl mx-auto relative z-0">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-bold text-gray-100 text-center leading-none tracking-tighter"
          >
            SUMIP
          </motion.h2>
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-bold text-gray-100 text-center leading-none tracking-tighter -mt-10 md:-mt-20"
          >
            VIP
          </motion.h2>
        </div>

        {/* Center Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-8"
        >
          {['About us', 'Blog', 'Contact us'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-gray-600 hover:text-black transition-colors flex items-center gap-1"
            >
              {link}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          ))}
        </motion.div>
      </section>

      {/* VIP Packages */}
      <section className="py-20 px-6 bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-light text-gray-900 mb-4">VIP Experience Packages</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Elevate your celebration with our exclusive VIP packages designed for those who demand the extraordinary
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {vipPackages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`p-8 rounded-3xl bg-gradient-to-br ${pkg.color} border ${pkg.borderColor} shadow-lg shadow-cyan-100/50 ${pkg.popular ? 'text-white' : 'text-gray-800'}`}
              >
                {pkg.popular && (
                  <span className="inline-block px-3 py-1 bg-white/30 rounded-full text-xs mb-4 text-white font-medium">
                    Most Popular
                  </span>
                )}
                <h3 className={`text-2xl font-semibold mb-2 ${pkg.popular ? 'text-white' : 'text-gray-900'}`}>{pkg.name}</h3>
                <p className={`text-4xl font-bold mb-6 ${pkg.popular ? 'text-white' : pkg.accentColor}`}>{pkg.priceFormatted}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className={`flex items-center gap-2 text-sm ${pkg.popular ? 'text-white/90' : 'text-gray-600'}`}>
                      <svg className={`w-5 h-5 ${pkg.popular ? 'text-white' : 'text-teal-500'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 6L9 17l-5-5"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSelectPackage(pkg)}
                  className={`w-full py-3 rounded-full font-medium transition-colors ${
                    pkg.popular
                      ? 'bg-white text-teal-600 hover:bg-white/90'
                      : 'bg-teal-500 text-white hover:bg-teal-600'
                  }`}
                >
                  Select Package
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
