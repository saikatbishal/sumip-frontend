import { motion, AnimatePresence } from 'motion/react'
import { useState, useRef, useEffect } from 'react'
import { Footer } from '../components'
import { useAppDispatch, useAppSelector } from '../store'
import {
  setPartyTitle,
  setVibe,
  setDressCode,
  setDecorations,
  addGuest,
  removeGuest,
  setBudgetRange,
  setCatering,
  setByob,
  addItineraryItem,
  setEventDate,
  setEventDateEnd,
} from '../store/slices/planningSlice'

const planningTabs = ['Theme', 'Guests', 'Music', 'Food', 'Itinerary']

// Time slots for dropdown
const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
  '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM', '11:00 PM'
]

// Generate dates for the next 90 days
const generateDates = () => {
  const dates = []
  const today = new Date()
  for (let i = 0; i < 90; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    dates.push(date)
  }
  return dates
}

const availableDates = generateDates()

const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

const formatDateValue = (date: Date) => {
  return date.toISOString().split('T')[0]
}

export default function PlanningPage() {
  const dispatch = useAppDispatch()
  const {
    partyTitle,
    vibe,
    dressCode,
    decorations,
    guests,
    budgetMin,
    budgetMax,
    catering,
    byob,
    eventDate,
    eventDateEnd,
  } = useAppSelector((state) => state.planning)

  const [activeTab, setActiveTab] = useState('Theme')
  const [guestInput, setGuestInput] = useState('')
  const [showTimeDropdown, setShowTimeDropdown] = useState(false)
  const [showDateDropdown, setShowDateDropdown] = useState(false)
  const [showEndDateDropdown, setShowEndDateDropdown] = useState(false)
  const [selectedTime, setSelectedTime] = useState('')
  const [activityInput, setActivityInput] = useState('')
  const [showFinalizePopover, setShowFinalizePopover] = useState(false)

  const timeDropdownRef = useRef<HTMLDivElement>(null)
  const dateDropdownRef = useRef<HTMLDivElement>(null)
  const endDateDropdownRef = useRef<HTMLDivElement>(null)
  const finalizeRef = useRef<HTMLDivElement>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (timeDropdownRef.current && !timeDropdownRef.current.contains(event.target as Node)) {
        setShowTimeDropdown(false)
      }
      if (dateDropdownRef.current && !dateDropdownRef.current.contains(event.target as Node)) {
        setShowDateDropdown(false)
      }
      if (endDateDropdownRef.current && !endDateDropdownRef.current.contains(event.target as Node)) {
        setShowEndDateDropdown(false)
      }
      if (finalizeRef.current && !finalizeRef.current.contains(event.target as Node)) {
        setShowFinalizePopover(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleAddGuest = () => {
    if (guestInput.trim()) {
      dispatch(addGuest({ name: guestInput.trim() }))
      setGuestInput('')
    }
  }

  const handleAddItinerary = () => {
    if (selectedTime && activityInput.trim()) {
      dispatch(addItineraryItem({ timeSlot: selectedTime, activity: activityInput.trim() }))
      setSelectedTime('')
      setActivityInput('')
    }
  }

  // Two-way slider logic
  const handleSliderChange = (type: 'min' | 'max', value: number) => {
    if (type === 'min') {
      const newMin = Math.min(value, budgetMax - 100)
      dispatch(setBudgetRange({ min: newMin, max: budgetMax }))
    } else {
      const newMax = Math.max(value, budgetMin + 100)
      dispatch(setBudgetRange({ min: budgetMin, max: newMax }))
    }
  }

  const minPercent = ((budgetMin - 500) / (5000 - 500)) * 100
  const maxPercent = ((budgetMax - 500) / (5000 - 500)) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-teal-50">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-200/30 rounded-full blur-3xl" />
      <div className="absolute top-40 right-20 w-48 h-48 bg-teal-200/30 rounded-full blur-3xl" />

      {/* Hero Section */}
      <section className="relative py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Plan Your Epic
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-teal-500">
              Summer Party
            </span>{' '}
            Experience!
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-4 flex-wrap"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium shadow-lg shadow-black/20"
            >
              Start Planning
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-200 flex items-center gap-2"
            >
              Browse Themes
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* Planning Cards Grid */}
      <section className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Theme & Vibes Card - Spans 2 rows */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:row-span-2 bg-white rounded-3xl p-6 shadow-lg shadow-cyan-100/50 border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-100 to-teal-100 flex items-center justify-center">
                  <span className="text-xl">🎨</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Theme & Vibes</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Party Title"
                    value={partyTitle}
                    onChange={(e) => dispatch(setPartyTitle(e.target.value))}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
                  />
                </div>

                <div>
                  <select
                    value={vibe}
                    onChange={(e) => dispatch(setVibe(e.target.value))}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 appearance-none cursor-pointer"
                  >
                    <option value="">Vibe (e.g., Poolside, Neon, Chill)</option>
                    <option value="poolside">Poolside Paradise</option>
                    <option value="neon">Neon Nights</option>
                    <option value="chill">Chill & Relax</option>
                    <option value="tropical">Tropical Escape</option>
                  </select>
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-700">Dress Code</span>
                  <button
                    onClick={() => dispatch(setDressCode(!dressCode))}
                    className={`w-12 h-6 rounded-full transition-colors ${dressCode ? 'bg-cyan-500' : 'bg-gray-300'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${dressCode ? 'translate-x-6' : 'translate-x-0.5'}`} />
                  </button>
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-700">Decorations</span>
                  <button
                    onClick={() => dispatch(setDecorations(!decorations))}
                    className={`w-12 h-6 rounded-full transition-colors ${decorations ? 'bg-cyan-500' : 'bg-gray-300'}`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${decorations ? 'translate-x-6' : 'translate-x-0.5'}`} />
                  </button>
                </div>

                <div className="pt-4">
                  <p className="text-xs text-gray-400 mb-3">Color Palette</p>
                  <div className="flex gap-2">
                    {['bg-cyan-400', 'bg-teal-400', 'bg-emerald-400', 'bg-pink-400', 'bg-orange-400'].map((color) => (
                      <button
                        key={color}
                        className={`w-8 h-8 rounded-full ${color} hover:scale-110 transition-transform ring-2 ring-offset-2 ring-transparent hover:ring-gray-300`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Guest List Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-3xl p-6 shadow-lg shadow-cyan-100/50 border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-100 to-teal-100 flex items-center justify-center">
                  <span className="text-xl">👥</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Guest List</h3>
                <span className="ml-auto text-xs bg-cyan-100 text-cyan-600 px-2 py-1 rounded-full">
                  {guests.length} guests
                </span>
              </div>

              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  placeholder="Add Guest Name"
                  value={guestInput}
                  onChange={(e) => setGuestInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddGuest()}
                  className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                />
                <button
                  onClick={handleAddGuest}
                  className="px-3 py-2.5 bg-cyan-500 text-white rounded-xl hover:bg-cyan-600 transition-colors"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </button>
              </div>

              {guests.length > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex -space-x-2">
                    {guests.slice(0, 4).map((guest, i) => (
                      <div
                        key={guest.id}
                        className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium text-white ${
                          ['bg-orange-400', 'bg-pink-400', 'bg-blue-400', 'bg-green-400'][i % 4]
                        }`}
                        title={guest.name}
                      >
                        {guest.name.charAt(0).toUpperCase()}
                      </div>
                    ))}
                  </div>
                  {guests.length > 4 && (
                    <span className="text-xs text-gray-500">+{guests.length - 4} more</span>
                  )}
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Import Contacts
              </motion.button>
            </motion.div>

            {/* Music Playlist Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-3xl p-6 shadow-lg shadow-cyan-100/50 border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-100 to-teal-100 flex items-center justify-center">
                  <span className="text-xl">🎵</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Music Playlist</h3>
              </div>

              <div className="relative mb-4">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  placeholder="Search for songs"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              <p className="text-xs text-gray-400 mb-2">Collaborative playlist</p>
              <div className="space-y-2">
                {[
                  { name: 'Summer Vibes Mix', likes: 24 },
                  { name: 'Pool Party Hits', likes: 18 },
                ].map((song) => (
                  <div key={song.name} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-teal-400" />
                      <span className="text-xs text-gray-700">{song.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-cyan-500">♥</span>
                      <span className="text-xs text-gray-400">{song.likes}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Food & Drinks Card with Two-Way Slider */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-3xl p-6 shadow-lg shadow-cyan-100/50 border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-100 to-teal-100 flex items-center justify-center">
                  <span className="text-xl">🍹</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Food & Drinks</h3>
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-500">Budget Range</span>
                  <span className="text-sm font-semibold text-cyan-600">
                    ${budgetMin.toLocaleString()} - ${budgetMax.toLocaleString()}
                  </span>
                </div>

                {/* Two-way Range Slider */}
                <div className="relative h-2 mt-6 mb-2" ref={sliderRef}>
                  {/* Track background */}
                  <div className="absolute inset-0 bg-gray-200 rounded-full" />

                  {/* Active track */}
                  <div
                    className="absolute h-full bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full"
                    style={{
                      left: `${minPercent}%`,
                      width: `${maxPercent - minPercent}%`,
                    }}
                  />

                  {/* Min thumb */}
                  <input
                    type="range"
                    min={500}
                    max={5000}
                    step={100}
                    value={budgetMin}
                    onChange={(e) => handleSliderChange('min', Number(e.target.value))}
                    className="absolute w-full h-2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-cyan-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-cyan-500 [&::-moz-range-thumb]:shadow-lg [&::-moz-range-thumb]:cursor-pointer"
                  />

                  {/* Max thumb */}
                  <input
                    type="range"
                    min={500}
                    max={5000}
                    step={100}
                    value={budgetMax}
                    onChange={(e) => handleSliderChange('max', Number(e.target.value))}
                    className="absolute w-full h-2 appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-teal-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-teal-500 [&::-moz-range-thumb]:shadow-lg [&::-moz-range-thumb]:cursor-pointer"
                  />
                </div>

                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>$500</span>
                  <span>$5,000</span>
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={catering}
                    onChange={() => dispatch(setCatering(!catering))}
                    className="w-4 h-4 rounded border-gray-300 text-cyan-500 focus:ring-cyan-500"
                  />
                  <span className="text-sm text-gray-700">Catering Service</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={byob}
                    onChange={() => dispatch(setByob(!byob))}
                    className="w-4 h-4 rounded border-gray-300 text-cyan-500 focus:ring-cyan-500"
                  />
                  <span className="text-sm text-gray-700">BYOB (Bring Your Own)</span>
                </label>
              </div>
            </motion.div>

            {/* Itinerary Card - Spans 2 columns */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-lg shadow-cyan-100/50 border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-100 to-teal-100 flex items-center justify-center">
                  <span className="text-xl">📅</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Itinerary</h3>
              </div>

              {/* Date Pickers */}
              <div className="grid md:grid-cols-2 gap-3 mb-4">
                {/* Start Date */}
                <div className="relative" ref={dateDropdownRef}>
                  <label className="text-xs text-gray-500 mb-1 block">Event Start Date</label>
                  <button
                    onClick={() => setShowDateDropdown(!showDateDropdown)}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <span className={eventDate ? 'text-gray-900' : 'text-gray-400'}>
                      {eventDate ? formatDate(new Date(eventDate)) : 'Select start date'}
                    </span>
                    <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {showDateDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-50 top-full left-0 mt-2 w-full bg-white rounded-xl shadow-xl border border-gray-100 max-h-64 overflow-y-auto"
                      >
                        {availableDates.map((date) => (
                          <button
                            key={formatDateValue(date)}
                            onClick={() => {
                              dispatch(setEventDate(formatDateValue(date)))
                              setShowDateDropdown(false)
                            }}
                            className={`w-full px-4 py-2.5 text-left text-sm hover:bg-cyan-50 transition-colors ${
                              eventDate === formatDateValue(date) ? 'bg-cyan-100 text-cyan-700' : 'text-gray-700'
                            }`}
                          >
                            {formatDate(date)}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* End Date */}
                <div className="relative" ref={endDateDropdownRef}>
                  <label className="text-xs text-gray-500 mb-1 block">Event End Date</label>
                  <button
                    onClick={() => setShowEndDateDropdown(!showEndDateDropdown)}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <span className={eventDateEnd ? 'text-gray-900' : 'text-gray-400'}>
                      {eventDateEnd ? formatDate(new Date(eventDateEnd)) : 'Select end date'}
                    </span>
                    <svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {showEndDateDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-50 top-full left-0 mt-2 w-full bg-white rounded-xl shadow-xl border border-gray-100 max-h-64 overflow-y-auto"
                      >
                        {availableDates
                          .filter((date) => !eventDate || formatDateValue(date) >= eventDate)
                          .map((date) => (
                            <button
                              key={formatDateValue(date)}
                              onClick={() => {
                                dispatch(setEventDateEnd(formatDateValue(date)))
                                setShowEndDateDropdown(false)
                              }}
                              className={`w-full px-4 py-2.5 text-left text-sm hover:bg-cyan-50 transition-colors ${
                                eventDateEnd === formatDateValue(date) ? 'bg-cyan-100 text-cyan-700' : 'text-gray-700'
                              }`}
                            >
                              {formatDate(date)}
                            </button>
                          ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Activity icons */}
              <div className="flex gap-4 mb-4 overflow-x-auto pb-2">
                {[
                  { icon: '🎉', label: 'Welcome' },
                  { icon: '🏊', label: 'Pool Time' },
                  { icon: '🍔', label: 'BBQ' },
                  { icon: '🎵', label: 'DJ Set' },
                  { icon: '🎆', label: 'Fireworks' },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col items-center gap-1 min-w-[60px]">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-xl hover:bg-cyan-50 transition-colors cursor-pointer">
                      {item.icon}
                    </div>
                    <span className="text-xs text-gray-500">{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Time Slot and Activity inputs */}
              <div className="grid md:grid-cols-2 gap-3">
                {/* Time Slot Dropdown */}
                <div className="relative" ref={timeDropdownRef}>
                  <button
                    onClick={() => setShowTimeDropdown(!showTimeDropdown)}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  >
                    <span className={selectedTime ? 'text-gray-900' : 'text-gray-400'}>
                      {selectedTime || 'Time Slot (e.g., 4:00 PM)'}
                    </span>
                    <svg className={`w-4 h-4 text-gray-400 transition-transform ${showTimeDropdown ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {showTimeDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-50 top-full left-0 mt-2 w-full bg-white rounded-xl shadow-xl border border-gray-100 max-h-64 overflow-y-auto"
                      >
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            onClick={() => {
                              setSelectedTime(time)
                              setShowTimeDropdown(false)
                            }}
                            className={`w-full px-4 py-2.5 text-left text-sm hover:bg-cyan-50 transition-colors ${
                              selectedTime === time ? 'bg-cyan-100 text-cyan-700' : 'text-gray-700'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Activity"
                    value={activityInput}
                    onChange={(e) => setActivityInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddItinerary()}
                    className="flex-1 px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
                  />
                  <button
                    onClick={handleAddItinerary}
                    className="px-4 py-2.5 bg-cyan-500 text-white rounded-xl hover:bg-cyan-600 transition-colors text-sm font-medium"
                  >
                    Add
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Quick Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="bg-gradient-to-br from-cyan-500 to-teal-500 rounded-3xl p-6 text-white"
            >
              <h3 className="text-lg font-semibold mb-4">Party Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-cyan-100 text-sm">Guests</span>
                  <span className="font-semibold">{guests.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-cyan-100 text-sm">Songs</span>
                  <span className="font-semibold">48</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-cyan-100 text-sm">Activities</span>
                  <span className="font-semibold">6</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-cyan-100 text-sm">Budget</span>
                  <span className="font-semibold">${budgetMin.toLocaleString()} - ${budgetMax.toLocaleString()}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bottom Navigation Tabs */}
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="bg-white rounded-full p-2 shadow-lg shadow-cyan-100/50 border border-gray-100 flex items-center justify-between gap-2 flex-wrap"
          >
            {planningTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeTab === tab
                    ? 'bg-gray-100 text-gray-900'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}

            {/* Finalize Button with Popover */}
            <div className="relative" ref={finalizeRef}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowFinalizePopover(!showFinalizePopover)}
                className="px-6 py-2.5 bg-cyan-500 text-white rounded-full text-sm font-medium hover:bg-cyan-600 transition-colors"
              >
                Finalize & Send Invites
              </motion.button>

              <AnimatePresence>
                {showFinalizePopover && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute bottom-full right-0 mb-3 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
                  >
                    <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-cyan-50 to-teal-50">
                      <h4 className="font-semibold text-gray-900">Guest List ({guests.length})</h4>
                      <p className="text-xs text-gray-500 mt-1">Review your guests before sending invites</p>
                    </div>

                    <div className="max-h-64 overflow-y-auto">
                      {guests.length === 0 ? (
                        <div className="p-6 text-center">
                          <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                            <svg className="w-6 h-6 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                              <circle cx="9" cy="7" r="4" />
                              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                          </div>
                          <p className="text-sm text-gray-500">No guests added yet</p>
                          <p className="text-xs text-gray-400 mt-1">Add guests to your list above</p>
                        </div>
                      ) : (
                        <div className="p-2">
                          {guests.map((guest) => (
                            <div
                              key={guest.id}
                              className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors group"
                            >
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center text-white text-sm font-medium">
                                  {guest.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-gray-900">{guest.name}</p>
                                  <p className="text-xs text-gray-400">
                                    Added {new Date(guest.addedAt).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => dispatch(removeGuest(guest.id))}
                                className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-50 rounded-lg transition-all text-gray-400 hover:text-red-500"
                              >
                                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                  <line x1="18" y1="6" x2="6" y2="18" />
                                  <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="p-4 border-t border-gray-100 bg-gray-50">
                      <button
                        onClick={() => {
                          // Here you would send the invites
                          alert(`Sending invites to ${guests.length} guests!`)
                          setShowFinalizePopover(false)
                        }}
                        disabled={guests.length === 0}
                        className="w-full py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl font-medium hover:from-cyan-600 hover:to-teal-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 2L11 13" />
                          <path d="M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                        Send {guests.length} Invite{guests.length !== 1 ? 's' : ''}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
