import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Footer } from '../components'

interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}

const faqs: FAQ[] = [
  {
    id: '1',
    question: 'What types of summer parties do you organize?',
    answer: 'We specialize in pool parties, beach events, rooftop celebrations, garden parties, and exclusive VIP experiences. Each event is customized to your preferences, from intimate gatherings of 20 guests to large celebrations of 500+.',
    category: 'Services',
  },
  {
    id: '2',
    question: 'How far in advance should I book?',
    answer: 'We recommend booking at least 4-6 weeks in advance for standard events and 2-3 months for VIP experiences or peak summer dates. However, we can accommodate last-minute requests based on availability.',
    category: 'Booking',
  },
  {
    id: '3',
    question: 'What is included in your party packages?',
    answer: 'Our packages include venue coordination, decoration setup, catering arrangements, entertainment booking, photography services, and a dedicated event coordinator. VIP packages also include premium bar service, personal butlers, and exclusive amenities.',
    category: 'Services',
  },
  {
    id: '4',
    question: 'Can I customize my party theme?',
    answer: 'Absolutely! We offer fully customizable themes from tropical paradise and neon nights to elegant sunset soirées. Our design team works closely with you to bring your vision to life with custom decorations, lighting, and ambiance.',
    category: 'Customization',
  },
  {
    id: '5',
    question: 'What is your cancellation policy?',
    answer: 'Cancellations made 30+ days before the event receive a full refund minus a 10% processing fee. Cancellations 14-30 days out receive 50% refund. Within 14 days, deposits are non-refundable but can be applied to a future booking within 12 months.',
    category: 'Booking',
  },
  {
    id: '6',
    question: 'Do you provide catering services?',
    answer: 'Yes! We partner with top-rated caterers offering diverse menus from BBQ and seafood to gourmet cuisine and vegan options. We also provide professional bartenders, custom cocktail menus, and premium drink packages.',
    category: 'Services',
  },
  {
    id: '7',
    question: 'What safety measures do you have for pool parties?',
    answer: 'Safety is our priority. We provide certified lifeguards, first-aid stations, clearly marked depth zones, and non-slip surfaces. All pool equipment is inspected, and we maintain appropriate guest-to-lifeguard ratios.',
    category: 'Safety',
  },
  {
    id: '8',
    question: 'How do payments work?',
    answer: 'We require a 30% deposit to secure your date, with the remaining balance due 7 days before the event. We accept all major credit cards, bank transfers, and offer flexible payment plans for larger events.',
    category: 'Booking',
  },
]

const categories = ['All', ...Array.from(new Set(faqs.map((faq) => faq.category)))]

export default function FAQsPage() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredFaqs = activeCategory === 'All'
    ? faqs
    : faqs.filter((faq) => faq.category === activeCategory)

  const toggleFaq = (id: string) => {
    setActiveId(activeId === id ? null : id)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-50 border border-cyan-100 rounded-full text-sm text-cyan-600 mb-6"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span>Help Center</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
          >
            Frequently Asked{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-teal-500">
              Questions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-500 max-w-2xl mx-auto"
          >
            Everything you need to know about planning your perfect summer party.
            Can't find what you're looking for? Contact our support team.
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-6 pb-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gray-900 text-white shadow-lg shadow-gray-900/20'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Cards */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="grid gap-4"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredFaqs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <motion.div
                    layout
                    onClick={() => toggleFaq(faq.id)}
                    className={`bg-white rounded-2xl border cursor-pointer overflow-hidden transition-shadow duration-300 ${
                      activeId === faq.id
                        ? 'border-cyan-200 shadow-lg shadow-cyan-100/50'
                        : 'border-gray-100 hover:border-gray-200 hover:shadow-md'
                    }`}
                  >
                    {/* Question Header */}
                    <motion.div
                      layout="position"
                      className="p-6 flex items-start gap-4"
                    >
                      <motion.div
                        animate={{
                          backgroundColor: activeId === faq.id ? 'rgb(6, 182, 212)' : 'rgb(243, 244, 246)',
                          color: activeId === faq.id ? 'white' : 'rgb(107, 114, 128)'
                        }}
                        transition={{ duration: 0.3 }}
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      >
                        <motion.svg
                          animate={{ rotate: activeId === faq.id ? 45 : 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="w-5 h-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </motion.svg>
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded-full">
                            {faq.category}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 pr-4">
                          {faq.question}
                        </h3>
                      </div>
                    </motion.div>

                    {/* Answer Content */}
                    <AnimatePresence initial={false}>
                      {activeId === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: 'auto',
                            opacity: 1,
                            transition: {
                              height: { duration: 0.3, ease: 'easeOut' },
                              opacity: { duration: 0.2, delay: 0.1 }
                            }
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                              height: { duration: 0.3, ease: 'easeIn' },
                              opacity: { duration: 0.1 }
                            }
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pl-20">
                            <div className="pt-2 border-t border-gray-100">
                              <p className="text-gray-600 leading-relaxed pt-4">
                                {faq.answer}
                              </p>
                              <div className="mt-4 flex items-center gap-4">
                                <span className="text-sm text-gray-400">Was this helpful?</span>
                                <div className="flex gap-2">
                                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-green-500">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                      <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                                    </svg>
                                  </button>
                                  <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-red-500">
                                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                      <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17" />
                                    </svg>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden border border-cyan-100"
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-200/40 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-200/40 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-200">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                Still have questions?
              </h2>

              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Can't find the answer you're looking for? Our friendly team is here to help you plan the perfect celebration.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-full font-medium hover:from-cyan-600 hover:to-teal-600 transition-all shadow-lg shadow-cyan-200 flex items-center gap-2"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Contact Support
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-white text-gray-700 rounded-full font-medium hover:bg-gray-50 transition-colors shadow-md flex items-center gap-2 border border-gray-200"
                >
                  <svg className="w-5 h-5 text-teal-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Schedule a Call
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
