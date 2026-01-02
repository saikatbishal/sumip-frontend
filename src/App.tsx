import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Header } from './components'
import {
  HomePage,
  PlanningPage,
  SummerPartiesPage,
  PricingPage,
  FAQsPage,
  AuthPage,
  PoolPartiesPage,
  BeachEventsPage,
  VIPExperiencePage,
} from './pages'
import PaymentModal from './components/PaymentModal'
import { useAppDispatch } from './store'
import { checkAuthStatus } from './store/slices/authSlice'
import './App.css'

function AppContent() {
  const location = useLocation()
  const dispatch = useAppDispatch()
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register'

  // Check auth status on mount
  useEffect(() => {
    dispatch(checkAuthStatus())
  }, [dispatch])

  return (
    <div className="landing-page">
      {!isAuthPage && <Header />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/planning" element={<PlanningPage />} />
        <Route path="/summer-parties" element={<SummerPartiesPage />} />
        <Route path="/summer-parties/pool-parties" element={<PoolPartiesPage />} />
        <Route path="/summer-parties/beach-events" element={<BeachEventsPage />} />
        <Route path="/summer-parties/vip-experience" element={<VIPExperiencePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/faqs" element={<FAQsPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage />} />
      </Routes>
      <PaymentModal />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App
