import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import SeoHead from './components/SeoHead'
import AboutUsPage from './pages/AboutUsPage'
import CareersPage from './pages/CareersPage'
import CommunityPage from './pages/CommunityPage'
import CompanyPage from './pages/CompanyPage'
import ContactPage from './pages/ContactPage'
import FAQPage from './pages/FAQPage'
import HelpCenterPage from './pages/HelpCenterPage'
import LeadershipPage from './pages/LeadershipPage'
import LandingPage from './pages/LandingPage'
import PressPage from './pages/PressPage'
import ProductPage from './pages/ProductPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import SupportTeamPage from './pages/SupportTeamPage'
import ProductsPage from './pages/ProductsPage'

const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'))
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'))

function RouteLoadingFallback() {
  return (
    <main
      aria-busy="true"
      className="flex min-h-[50vh] items-center justify-center bg-[#f4f4f4]"
    >
      <span className="h-7 w-7 animate-spin rounded-full border-2 border-stone-300 border-t-neutral-950" />
      <span className="sr-only">Loading journal…</span>
    </main>
  )
}

function AdminRouteSeo() {
  const { pathname } = useLocation()
  if (!pathname.startsWith('/admin')) return null

  return (
    <SeoHead
      description="Zayra store administration."
      noindex
      title="Admin | Zayra"
    />
  )
}

function App() {
  return (
    <BrowserRouter>
      <AdminRouteSeo />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/company" element={<CompanyPage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
        <Route path="/press" element={<PressPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route
          path="/blog"
          element={
            <Suspense fallback={<RouteLoadingFallback />}>
              <BlogPage />
            </Suspense>
          }
        />
        <Route
          path="/blog/:slug"
          element={
            <Suspense fallback={<RouteLoadingFallback />}>
              <BlogPostPage />
            </Suspense>
          }
        />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/help-center" element={<HelpCenterPage />} />
        <Route path="/support-team" element={<SupportTeamPage />} />
        <Route path="/community" element={<CommunityPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<RouteLoadingFallback />}>
              <AdminLoginPage />
            </Suspense>
          }
        />
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<RouteLoadingFallback />}>
              <AdminDashboardPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
