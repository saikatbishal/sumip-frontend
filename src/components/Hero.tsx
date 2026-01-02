import { motion } from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAppSelector } from '../store'

export default function Hero() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/planning')
    } else {
      navigate('/register')
    }
  }

  return (
    <section className="py-20 px-6 text-center max-md:py-15 max-md:px-4">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-3xl text-xs text-gray-600 mb-8 shadow-sm"
        >
          <span className="text-gray-400">★ ⚙ </span>
          <span className="font-medium">{t('hero.tagline')}</span>
          <span className="text-gray-400">→</span>
          <span className="text-gray-500">✦</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-black mb-6 tracking-tight max-md:text-3xl max-sm:text-2xl"
        >
          {t('hero.title1')}<br />
          {t('hero.title2')}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-base leading-relaxed text-gray-500 mb-8"
        >
          {t('hero.description')}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGetStarted}
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-black text-white border-none rounded-3xl text-sm font-medium transition-all shadow-lg shadow-black/15 cursor-pointer max-sm:px-6 max-sm:py-3 max-sm:text-sm"
        >
          {t('hero.getStarted')}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-4 text-xs text-gray-400"
        >
          <span className="text-gray-400">★</span> {t('hero.cancelAnytime')}
        </motion.p>
      </div>
    </section>
  )
}
