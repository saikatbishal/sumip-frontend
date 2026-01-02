import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useAppDispatch, useAppSelector } from '../store'
import { closePaymentModal, processPayment, resetPaymentStatus } from '../store/slices/paymentSlice'
import type { PaymentDetails } from '../store/slices/paymentSlice'

const formatCardNumber = (value: string) => {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
  const matches = v.match(/\d{4,16}/g)
  const match = (matches && matches[0]) || ''
  const parts = []
  for (let i = 0, len = match.length; i < len; i += 4) {
    parts.push(match.substring(i, i + 4))
  }
  if (parts.length) {
    return parts.join(' ')
  } else {
    return value
  }
}

const formatExpiry = (value: string) => {
  const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
  if (v.length >= 2) {
    return v.substring(0, 2) + '/' + v.substring(2, 4)
  }
  return v
}

export default function PaymentModal() {
  const dispatch = useAppDispatch()
  const { isModalOpen, selectedPackage, isProcessing, paymentStatus, error, transactionId } = useAppSelector(
    (state) => state.payment
  )
  const { user } = useAppSelector((state) => state.auth)

  const [formData, setFormData] = useState<PaymentDetails>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    email: '',
    country: 'United States',
    postalCode: '',
  })

  const [cardType, setCardType] = useState<'visa' | 'mastercard' | 'amex' | null>(null)

  useEffect(() => {
    if (user?.email) {
      setFormData((prev) => ({ ...prev, email: user.email }))
    }
  }, [user])

  useEffect(() => {
    // Detect card type
    const number = formData.cardNumber.replace(/\s/g, '')
    if (number.startsWith('4')) {
      setCardType('visa')
    } else if (/^5[1-5]/.test(number) || /^2[2-7]/.test(number)) {
      setCardType('mastercard')
    } else if (number.startsWith('34') || number.startsWith('37')) {
      setCardType('amex')
    } else {
      setCardType(null)
    }
  }, [formData.cardNumber])

  const handleClose = () => {
    dispatch(closePaymentModal())
    setFormData({
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardholderName: '',
      email: user?.email || '',
      country: 'United States',
      postalCode: '',
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedPackage) return
    dispatch(processPayment({ package: selectedPackage, paymentDetails: formData }))
  }

  const handleTryAgain = () => {
    dispatch(resetPaymentStatus())
  }

  if (!isModalOpen) return null

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Success State */}
            {paymentStatus === 'success' && (
              <div className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                  className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center"
                >
                  <svg className="w-10 h-10 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
                <p className="text-gray-500 mb-4">
                  Thank you for your purchase. Your {selectedPackage?.name} package is now active.
                </p>
                <p className="text-xs text-gray-400 mb-6">Transaction ID: {transactionId}</p>
                <button
                  onClick={handleClose}
                  className="w-full py-3 bg-cyan-500 text-white rounded-xl font-medium hover:bg-cyan-600 transition-colors"
                >
                  Done
                </button>
              </div>
            )}

            {/* Error State */}
            {paymentStatus === 'error' && (
              <div className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center"
                >
                  <svg className="w-10 h-10 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="15" y1="9" x2="9" y2="15" />
                    <line x1="9" y1="9" x2="15" y2="15" />
                  </svg>
                </motion.div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Failed</h2>
                <p className="text-gray-500 mb-6">{error || 'Something went wrong. Please try again.'}</p>
                <div className="flex gap-3">
                  <button
                    onClick={handleClose}
                    className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleTryAgain}
                    className="flex-1 py-3 bg-cyan-500 text-white rounded-xl font-medium hover:bg-cyan-600 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              </div>
            )}

            {/* Payment Form */}
            {(paymentStatus === 'idle' || paymentStatus === 'processing') && (
              <>
                {/* Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">S</span>
                      </div>
                      <div>
                        <h2 className="font-semibold text-gray-900">Sumip</h2>
                        <p className="text-xs text-gray-500">{selectedPackage?.name} Package</p>
                      </div>
                    </div>
                    <button
                      onClick={handleClose}
                      disabled={isProcessing}
                      className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors disabled:opacity-50"
                    >
                      <svg className="w-5 h-5 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Amount */}
                <div className="p-6 bg-gray-50 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Amount due</span>
                    <span className="text-2xl font-bold text-gray-900">{selectedPackage?.priceFormatted}</span>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
                      placeholder="you@example.com"
                      required
                      disabled={isProcessing}
                    />
                  </div>

                  {/* Card Information */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Card information</label>
                    <div className="border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-cyan-500/20 focus-within:border-cyan-500">
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.cardNumber}
                          onChange={(e) => setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) })}
                          className="w-full px-4 py-3 pr-20 text-sm focus:outline-none"
                          placeholder="1234 1234 1234 1234"
                          maxLength={19}
                          required
                          disabled={isProcessing}
                        />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                          <svg className={`w-8 h-5 ${cardType === 'visa' ? 'opacity-100' : 'opacity-30'}`} viewBox="0 0 32 20">
                            <rect width="32" height="20" rx="2" fill="#1A1F71"/>
                            <text x="16" y="13" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">VISA</text>
                          </svg>
                          <svg className={`w-8 h-5 ${cardType === 'mastercard' ? 'opacity-100' : 'opacity-30'}`} viewBox="0 0 32 20">
                            <rect width="32" height="20" rx="2" fill="#EB001B"/>
                            <circle cx="12" cy="10" r="6" fill="#EB001B"/>
                            <circle cx="20" cy="10" r="6" fill="#F79E1B"/>
                          </svg>
                          <svg className={`w-8 h-5 ${cardType === 'amex' ? 'opacity-100' : 'opacity-30'}`} viewBox="0 0 32 20">
                            <rect width="32" height="20" rx="2" fill="#006FCF"/>
                            <text x="16" y="13" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">AMEX</text>
                          </svg>
                        </div>
                      </div>
                      <div className="flex border-t border-gray-200">
                        <input
                          type="text"
                          value={formData.expiryDate}
                          onChange={(e) => setFormData({ ...formData, expiryDate: formatExpiry(e.target.value) })}
                          className="flex-1 px-4 py-3 text-sm border-r border-gray-200 focus:outline-none"
                          placeholder="MM / YY"
                          maxLength={5}
                          required
                          disabled={isProcessing}
                        />
                        <input
                          type="text"
                          value={formData.cvv}
                          onChange={(e) => setFormData({ ...formData, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                          className="flex-1 px-4 py-3 text-sm focus:outline-none"
                          placeholder="CVC"
                          maxLength={4}
                          required
                          disabled={isProcessing}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Cardholder Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Cardholder name</label>
                    <input
                      type="text"
                      value={formData.cardholderName}
                      onChange={(e) => setFormData({ ...formData, cardholderName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500"
                      placeholder="Full name on card"
                      required
                      disabled={isProcessing}
                    />
                  </div>

                  {/* Country & Postal */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Country or region</label>
                    <div className="border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-cyan-500/20 focus-within:border-cyan-500">
                      <select
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full px-4 py-3 text-sm focus:outline-none appearance-none bg-white cursor-pointer"
                        disabled={isProcessing}
                      >
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        <option>Australia</option>
                        <option>Germany</option>
                        <option>France</option>
                        <option>India</option>
                      </select>
                      <input
                        type="text"
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                        className="w-full px-4 py-3 text-sm border-t border-gray-200 focus:outline-none"
                        placeholder="ZIP / Postal code"
                        required
                        disabled={isProcessing}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={isProcessing}
                    whileHover={{ scale: isProcessing ? 1 : 1.01 }}
                    whileTap={{ scale: isProcessing ? 1 : 0.99 }}
                    className="w-full py-4 bg-cyan-500 text-white rounded-xl font-medium hover:bg-cyan-600 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Processing...</span>
                      </>
                    ) : (
                      <span>Pay {selectedPackage?.priceFormatted}</span>
                    )}
                  </motion.button>

                  {/* Security Note */}
                  <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                    <span>Secured by Stripe</span>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
