import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from '@/App'
import Footer from '@/components/footer'
import Header from '@/components/header'
import Breadcrumb from '@/components/breadcrumb'
import '@/main.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'}>
      <div className="h-screen flex flex-col">
        <Header />
        <div className="mx-auto w-full max-w-lg space-y-4 px-4 py-6 md:max-w-2xl">
          <Breadcrumb />
          <App />
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  </StrictMode>,
)
