import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Package {
  id: string
  name: string
  price: number
  priceFormatted: string
  features: string[]
  popular?: boolean
}

export interface PaymentDetails {
  cardNumber: string
  expiryDate: string
  cvv: string
  cardholderName: string
  email: string
  country: string
  postalCode: string
}

interface PaymentState {
  isModalOpen: boolean
  selectedPackage: Package | null
  isProcessing: boolean
  paymentStatus: 'idle' | 'processing' | 'success' | 'error'
  error: string | null
  transactionId: string | null
}

const initialState: PaymentState = {
  isModalOpen: false,
  selectedPackage: null,
  isProcessing: false,
  paymentStatus: 'idle',
  error: null,
  transactionId: null,
}

// Simulated payment processing
const simulatePayment = (_amount: number): Promise<{ transactionId: string }> => {
  return new Promise((resolve, reject) => {
    // Simulate Stripe API call delay
    // In production, amount would be sent to payment processor
    setTimeout(() => {
      // 90% success rate for simulation
      if (Math.random() > 0.1) {
        resolve({
          transactionId: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        })
      } else {
        reject(new Error('Payment declined. Please try again.'))
      }
    }, 2000)
  })
}

export const processPayment = createAsyncThunk(
  'payment/processPayment',
  async (
    { package: pkg, paymentDetails }: { package: Package; paymentDetails: PaymentDetails },
    { rejectWithValue }
  ) => {
    try {
      // Log Stripe key usage (placeholder)
      const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
      console.log('Processing payment with Stripe key:', stripeKey?.slice(0, 20) + '...')

      // Validate card details (basic validation)
      if (!paymentDetails.cardNumber || paymentDetails.cardNumber.replace(/\s/g, '').length !== 16) {
        throw new Error('Invalid card number')
      }

      if (!paymentDetails.expiryDate || !/^\d{2}\/\d{2}$/.test(paymentDetails.expiryDate)) {
        throw new Error('Invalid expiry date')
      }

      if (!paymentDetails.cvv || paymentDetails.cvv.length < 3) {
        throw new Error('Invalid CVV')
      }

      // Simulate payment processing
      const result = await simulatePayment(pkg.price)

      // Store transaction in localStorage for demo
      const transactions = JSON.parse(localStorage.getItem('transactions') || '[]')
      transactions.push({
        ...result,
        package: pkg,
        email: paymentDetails.email,
        timestamp: new Date().toISOString(),
      })
      localStorage.setItem('transactions', JSON.stringify(transactions))

      return result
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Payment failed')
    }
  }
)

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    openPaymentModal: (state, action: PayloadAction<Package>) => {
      state.isModalOpen = true
      state.selectedPackage = action.payload
      state.paymentStatus = 'idle'
      state.error = null
      state.transactionId = null
    },
    closePaymentModal: (state) => {
      state.isModalOpen = false
      state.selectedPackage = null
      state.paymentStatus = 'idle'
      state.error = null
      state.isProcessing = false
    },
    resetPaymentStatus: (state) => {
      state.paymentStatus = 'idle'
      state.error = null
      state.transactionId = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(processPayment.pending, (state) => {
        state.isProcessing = true
        state.paymentStatus = 'processing'
        state.error = null
      })
      .addCase(processPayment.fulfilled, (state, action) => {
        state.isProcessing = false
        state.paymentStatus = 'success'
        state.transactionId = action.payload.transactionId
      })
      .addCase(processPayment.rejected, (state, action) => {
        state.isProcessing = false
        state.paymentStatus = 'error'
        state.error = action.payload as string
      })
  },
})

export const { openPaymentModal, closePaymentModal, resetPaymentStatus } = paymentSlice.actions
export default paymentSlice.reducer
