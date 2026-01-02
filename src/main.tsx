import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store'
import './i18n'
import './index.css'
import App from './App.tsx'
import { loadFacebookSDK } from './lib/facebook'

// Preload Facebook SDK for faster login experience
loadFacebookSDK().catch((error) => {
  console.warn('Facebook SDK failed to load:', error.message)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
