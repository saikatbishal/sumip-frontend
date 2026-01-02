import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const socialLinks = [
  { name: 'Twitter', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
  { name: 'Instagram', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
  { name: 'TikTok', icon: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z' },
  { name: 'Behance', icon: 'M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z' },
]

export default function Footer() {
  const { t } = useTranslation()

  const services = {
    [t('footer.categories.travelTransport')]: [
      { name: t('footer.services.flightBookings'), desc: t('footer.services.flightBookingsDesc') },
      { name: t('footer.services.airportTransfers'), desc: t('footer.services.airportTransfersDesc') },
      { name: t('footer.services.carRentals'), desc: t('footer.services.carRentalsDesc') },
      { name: t('footer.services.yachtCharters'), desc: t('footer.services.yachtChartersDesc') },
      { name: t('footer.services.cruisePackages'), desc: t('footer.services.cruisePackagesDesc') },
    ],
    [t('footer.categories.accommodation')]: [
      { name: t('footer.services.hotelBookings'), desc: t('footer.services.hotelBookingsDesc') },
      { name: t('footer.services.airbnbRentals'), desc: t('footer.services.airbnbRentalsDesc') },
      { name: t('footer.services.beachResorts'), desc: t('footer.services.beachResortsDesc') },
      { name: t('footer.services.poolVillas'), desc: t('footer.services.poolVillasDesc') },
      { name: t('footer.services.hostelBookings'), desc: t('footer.services.hostelBookingsDesc') },
    ],
    [t('footer.categories.documentation')]: [
      { name: t('footer.services.visaServices'), desc: t('footer.services.visaServicesDesc') },
      { name: t('footer.services.passportServices'), desc: t('footer.services.passportServicesDesc') },
      { name: t('footer.services.travelInsurance'), desc: t('footer.services.travelInsuranceDesc') },
      { name: t('footer.services.documentAssistance'), desc: t('footer.services.documentAssistanceDesc') },
      { name: t('footer.services.eVisaProcessing'), desc: t('footer.services.eVisaProcessingDesc') },
    ],
    [t('footer.categories.experiences')]: [
      { name: t('footer.services.poolPartyPlanning'), desc: t('footer.services.poolPartyPlanningDesc') },
      { name: t('footer.services.beachParties'), desc: t('footer.services.beachPartiesDesc') },
      { name: t('footer.services.tourGuides'), desc: t('footer.services.tourGuidesDesc') },
      { name: t('footer.services.adventureTours'), desc: t('footer.services.adventureToursDesc') },
      { name: t('footer.services.waterSports'), desc: t('footer.services.waterSportsDesc') },
    ],
    [t('footer.categories.partyServices')]: [
      { name: t('footer.services.djMusic'), desc: t('footer.services.djMusicDesc') },
      { name: t('footer.services.cateringServices'), desc: t('footer.services.cateringServicesDesc') },
      { name: t('footer.services.decorationSetup'), desc: t('footer.services.decorationSetupDesc') },
      { name: t('footer.services.photography'), desc: t('footer.services.photographyDesc') },
      { name: t('footer.services.partyEquipment'), desc: t('footer.services.partyEquipmentDesc') },
    ],
    [t('footer.categories.concierge')]: [
      { name: t('footer.services.restaurantReservations'), desc: t('footer.services.restaurantReservationsDesc') },
      { name: t('footer.services.nightclubAccess'), desc: t('footer.services.nightclubAccessDesc') },
      { name: t('footer.services.spaWellness'), desc: t('footer.services.spaWellnessDesc') },
      { name: t('footer.services.shoppingTours'), desc: t('footer.services.shoppingToursDesc') },
      { name: t('footer.services.support247'), desc: t('footer.services.support247Desc') },
    ],
  }

  const quickLinks = [
    { name: t('footer.aboutUs'), path: '/about' },
    { name: t('footer.blog'), path: '/blog' },
    { name: t('footer.contactUs'), path: '/contact' },
    { name: t('footer.careers'), path: '/careers' },
    { name: t('footer.partnerWithUs'), path: '/partners' },
  ]

  return (
    <footer className="bg-white border-t border-gray-100">
      {/* Large Brand Text */}
      <div className="overflow-hidden py-16 bg-gray-50">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: '-50%' }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap"
        >
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-[12rem] font-bold text-gray-100 tracking-tighter mx-8">
              SUMIP-SUMMER
            </span>
          ))}
        </motion.div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-black mb-4">{t('footer.ourServices')}</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            {t('footer.servicesDescription')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {Object.entries(services).map(([category, items], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h3 className="font-semibold text-black mb-4 text-sm">{category}</h3>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.name}>
                    <a href="#" className="group block">
                      <span className="text-sm text-gray-600 hover:text-black transition-colors">
                        {item.name}
                      </span>
                      <span className="block text-xs text-gray-400 group-hover:text-gray-500 transition-colors">
                        {item.desc}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Images */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-r from-cyan-50 via-pink-50 to-orange-50">
        <motion.div
          initial={{ rotate: -5, y: 50 }}
          whileInView={{ rotate: -5, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute left-[10%] -bottom-10 w-48 h-64 rounded-2xl overflow-hidden shadow-xl rotate-[-5deg]"
        >
          <img
            src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=500&fit=crop"
            alt="Pool party"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ rotate: 5, y: 50 }}
          whileInView={{ rotate: 5, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute right-[10%] -bottom-10 w-48 h-64 rounded-2xl overflow-hidden shadow-xl rotate-[5deg]"
        >
          <img
            src="https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=400&h=500&fit=crop"
            alt="Summer fun"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            {/* Logo & Description */}
            <div className="max-w-sm">
              <Link to="/" className="text-2xl font-bold text-black no-underline">
                Sumip
              </Link>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                {t('footer.brandDescription')}
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap gap-6">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-gray-600 hover:text-black transition-colors flex items-center gap-1 no-underline"
                >
                  {link.name}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 hover:border-gray-300 transition-colors"
                  aria-label={social.name}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-gray-600">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-12 pt-8 border-t border-gray-100">
            <p className="text-sm text-gray-400">
              © 2024 Sumip. {t('footer.allRightsReserved')}
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">{t('footer.privacyPolicy')}</a>
              <a href="#" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">{t('footer.termsOfService')}</a>
              <a href="#" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">{t('footer.cookiePolicy')}</a>
            </div>
            <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3"/>
              </svg>
              {t('footer.buyUsCoffee')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
