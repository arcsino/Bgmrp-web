import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { Layout } from '@/components/layout/Layout'
import { ToastProvider } from '@/components/ui/Toast'
import { HomePage } from '@/pages/HomePage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { ProjectEditPage } from '@/pages/ProjectEditPage'
import { HelpPage } from '@/pages/HelpPage'

// Apply saved theme before first render
const saved = localStorage.getItem('bgmrp-theme')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
document.documentElement.className = saved ?? (prefersDark ? 'dark' : 'light')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectEditPage />} />
            <Route path="/help" element={<HelpPage />} />
          </Routes>
        </Layout>
      </ToastProvider>
    </BrowserRouter>
  </StrictMode>,
)
