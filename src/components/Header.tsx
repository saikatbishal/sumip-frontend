import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { useAppDispatch, useAppSelector } from '../store'
import { logout } from '../store/slices/authSlice'
import { languages, type LanguageCode } from '../i18n'

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showLangMenu, setShowLangMenu] = useState(false)

  const { t, i18n } = useTranslation()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAppSelector((state) => state.auth)

  const currentLang = languages.find((l) => l.code === i18n.language) || languages[0]

  const changeLanguage = (code: LanguageCode) => {
    i18n.changeLanguage(code)
    setShowLangMenu(false)
  }

  const handleLogout = () => {
    dispatch(logout())
    setShowUserMenu(false)
    navigate('/')
  }

  const navItems = [
    { label: t('header.home'), path: '/', key: 'home' },
    { label: t('header.planning'), path: '/planning', hasDropdown: true, key: 'planning' },
    {
      label: t('header.summerParties'),
      path: '/summer-parties',
      hasDropdown: true,
      key: 'summer-parties',
      dropdownItems: [
        {
          label: t('nav.poolParties'),
          path: '/summer-parties/pool-parties',
          description: t('nav.poolPartiesDesc'),
          icon: '🏊',
        },
        {
          label: t('nav.beachEvents'),
          path: '/summer-parties/beach-events',
          description: t('nav.beachEventsDesc'),
          icon: '🏖️',
        },
        {
          label: t('nav.vipExperience'),
          path: '/summer-parties/vip-experience',
          description: t('nav.vipExperienceDesc'),
          icon: '✨',
        },
      ],
    },
    { label: t('header.pricing'), path: '/pricing', key: 'pricing' },
    { label: t('header.faqs'), path: '/faqs', key: 'faqs' },
  ]

  return (
    <header className="sticky top-0 bg-white/90 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between flex-wrap gap-4">
        <Link to="/" className="text-2xl font-bold text-black tracking-tight no-underline">
          Sumip
        </Link>

        <nav className="max-md:order-3 max-md:w-full">
          <ul className="flex gap-2 list-none m-0 p-0 max-md:justify-center max-md:flex-wrap">
            {navItems.map((item) => (
              <li
                key={item.key}
                className="relative"
                onMouseEnter={() => item.dropdownItems && setOpenDropdown(item.key)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {item.dropdownItems ? (
                  <>
                    <button
                      className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 rounded-lg transition-colors hover:bg-gray-100 hover:text-black bg-transparent border-none cursor-pointer"
                    >
                      {item.label}
                      <motion.svg
                        animate={{ rotate: openDropdown === item.key ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="opacity-60"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </motion.svg>
                    </button>

                    <AnimatePresence>
                      {openDropdown === item.key && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 overflow-hidden z-50"
                        >
                          <div className="p-2">
                            {item.dropdownItems.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.path}
                                to={dropdownItem.path}
                                className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors no-underline group"
                                onClick={() => setOpenDropdown(null)}
                              >
                                <span className="text-2xl">{dropdownItem.icon}</span>
                                <div>
                                  <div className="font-medium text-gray-900 group-hover:text-black flex items-center gap-1">
                                    {dropdownItem.label}
                                    <motion.svg
                                      initial={{ x: 0 }}
                                      whileHover={{ x: 3 }}
                                      width="12"
                                      height="12"
                                      viewBox="0 0 12 12"
                                      fill="none"
                                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                      <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                    </motion.svg>
                                  </div>
                                  <div className="text-xs text-gray-500 mt-0.5">
                                    {dropdownItem.description}
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                          <div className="border-t border-gray-100 p-3 bg-gray-50">
                            <Link
                              to="/summer-parties"
                              className="text-xs text-gray-500 hover:text-black transition-colors no-underline flex items-center gap-1"
                              onClick={() => setOpenDropdown(null)}
                            >
                              {t('header.viewAllSummerParties')}
                              <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                                <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={item.path}
                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 rounded-lg transition-colors hover:bg-gray-100 hover:text-black no-underline"
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <svg className="opacity-60" width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 max-sm:gap-2">
          <div
            className="relative"
            onMouseEnter={() => setShowLangMenu(true)}
            onMouseLeave={() => setShowLangMenu(false)}
          >
            <button className="flex items-center gap-1.5 px-3 py-2 bg-transparent border-none text-sm text-gray-700 rounded-lg transition-colors hover:bg-gray-100 cursor-pointer max-sm:px-2 max-sm:py-1.5 max-sm:text-xs">
              <span className="text-base">{currentLang.flag}</span>
              <span className="max-sm:hidden">{currentLang.name}</span>
              <motion.svg
                animate={{ rotate: showLangMenu ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="opacity-60"
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
              >
                <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </motion.svg>
            </button>

            <AnimatePresence>
              {showLangMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 mt-2 w-40 bg-white rounded-xl shadow-xl shadow-black/10 border border-gray-100 overflow-hidden z-50"
                >
                  <div className="p-1">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => changeLanguage(lang.code)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm transition-colors border-none cursor-pointer ${
                          lang.code === currentLang.code
                            ? 'bg-gray-100 text-black font-medium'
                            : 'bg-transparent text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="text-base">{lang.flag}</span>
                        <span>{lang.name}</span>
                        {lang.code === currentLang.code && (
                          <svg className="w-4 h-4 ml-auto text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {isAuthenticated && user ? (
            <div
              className="relative"
              onMouseEnter={() => setShowUserMenu(true)}
              onMouseLeave={() => setShowUserMenu(false)}
            >
              <button className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-white text-xs font-medium">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <span className="text-sm font-medium text-gray-700 max-sm:hidden">{user.name}</span>
                <svg className="w-4 h-4 text-gray-500" viewBox="0 0 12 12" fill="none">
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl shadow-black/10 border border-gray-100 overflow-hidden z-50"
                  >
                    <div className="p-3 border-b border-gray-100">
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                    <div className="p-2">
                      <Link
                        to="/planning"
                        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors no-underline text-gray-700"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <span className="text-sm">{t('header.myPlans')}</span>
                      </Link>
                      <Link
                        to="/summer-parties/vip-experience"
                        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors no-underline text-gray-700"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
                        </svg>
                        <span className="text-sm">{t('header.vipPackages')}</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 p-2 rounded-lg hover:bg-red-50 transition-colors text-red-600 border-none bg-transparent cursor-pointer"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
                        </svg>
                        <span className="text-sm">{t('header.logout')}</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              to="/register"
              className="px-5 py-2.5 bg-black text-white border-none rounded-3xl text-sm font-medium transition-all hover:bg-gray-800 hover:-translate-y-0.5 no-underline max-sm:px-4 max-sm:py-2 max-sm:text-xs"
            >
              {t('header.register')}
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
