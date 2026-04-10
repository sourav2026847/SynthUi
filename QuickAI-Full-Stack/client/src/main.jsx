
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'


// Import your Publishable Key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

console.log('Environment check:', {
  hasKey: !!PUBLISHABLE_KEY,
  keyLength: PUBLISHABLE_KEY?.length,
  keyPrefix: PUBLISHABLE_KEY?.substring(0, 7),
  baseUrl: import.meta.env.VITE_BASE_URL
})

if (!PUBLISHABLE_KEY) {
  console.error('Missing Publishable Key. Please check your .env file.')
  console.error('Current env vars:', import.meta.env)
  throw new Error('Missing Publishable Key. Make sure VITE_CLERK_PUBLISHABLE_KEY is set in your .env file.')
}

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element not found! Make sure index.html has a div with id="root"')
}

try {
  createRoot(rootElement).render(
    <React.StrictMode>
      <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl='/'>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ClerkProvider>
    </React.StrictMode>
  )
  console.log('App rendered successfully')
} catch (error) {
  console.error('Error rendering app:', error)
  rootElement.innerHTML = `
    <div style="padding: 20px; font-family: Arial; color: red;">
      <h1>Error Loading App</h1>
      <p>${error.message}</p>
      <pre>${error.stack}</pre>
    </div>
  `
}
