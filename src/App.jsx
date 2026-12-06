import React, { lazy, Suspense, useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Header, Footer } from './components/Layout'
import { ScrollToTopAndAskAI } from './components/ScrollToTopAndAskAI'
import Home from './pages/Home'

const About = lazy(() => import('./pages/About.jsx'))
const BookDemo = lazy(() => import('./pages/BookDemo.jsx'))
const FAQ = lazy(() => import('./pages/FAQ.jsx'))
const LegalPolicy = lazy(() => import('./pages/LegalPolicy.jsx'))

const PAGE_METADATA = {
  '/': {
    title: 'Avenqeo AI | Intelligent Digital Employees & AI Automation',
    description: 'Meet Avenqeo AI digital employees, designed to coordinate business workflows and work alongside your team.',
  },
  '/about': {
    title: 'About Avenqeo AI | Our Vision and Mission',
    description: 'Learn about Avenqeo AI’s vision, mission and approach to intelligent digital workforces.',
  },
  '/book-a-demo': {
    title: 'Book a Demo | Avenqeo AI',
    description: 'Book a personalised Avenqeo AI demo to explore digital employees and workflow coordination for your team.',
  },
  '/faq': {
    title: 'Frequently Asked Questions | Avenqeo AI',
    description: 'Answers to common questions about Avenqeo AI digital employees and simulated product demonstrations.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy Draft | Avenqeo AI',
    description: 'Avenqeo AI privacy policy draft. This page requires legal review before publication.',
    indexable: false,
  },
  '/terms-of-service': {
    title: 'Terms of Service Draft | Avenqeo AI',
    description: 'Avenqeo AI terms of service draft. This page requires legal review before publication.',
    indexable: false,
  },
  '/cookie-policy': {
    title: 'Cookie Policy Draft | Avenqeo AI',
    description: 'Avenqeo AI cookie policy draft. This page requires legal review before publication.',
    indexable: false,
  },
  '/data-privacy-security': {
    title: 'Data Privacy & Security Draft | Avenqeo AI',
    description: 'Avenqeo AI data privacy and security draft. This page requires legal review before publication.',
    indexable: false,
  },
  '/refund-policy': {
    title: 'Refund & Cancellation Policy Draft | Avenqeo AI',
    description: 'Avenqeo AI refund and cancellation policy draft. This page requires legal review before publication.',
    indexable: false,
  },
  '/legal-contact': {
    title: 'Legal Contact & Grievance Draft | Avenqeo AI',
    description: 'Avenqeo AI legal contact and grievance information draft. This page requires legal review before publication.',
    indexable: false,
  },
}

function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    const routePath = pathname.replace(/\/+$/, '') || '/'
    const metadata = PAGE_METADATA[routePath]
    const description = metadata?.description || 'The page you are looking for could not be found.'
    const title = metadata?.title || 'Page Not Found | Avenqeo AI'
    const indexable = Boolean(metadata && metadata.indexable !== false)
    const canonicalUrl = `https://avenqeo-ai.in${routePath === '/' ? '/' : routePath}`

    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[name="robots"]')?.setAttribute('content', indexable ? 'index, follow' : 'noindex, nofollow')
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (metadata) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', canonicalUrl)
    } else {
      canonical?.remove()
    }
  }, [pathname])

  return null
}

function NotFound() {
  return (
    <section className="content-page" aria-labelledby="not-found-title">
      <div className="container content-page-inner">
        <span className="section-label">404</span>
        <h1 id="not-found-title">Page not found</h1>
        <p className="content-page-lead">That page may have moved or no longer exists.</p>
        <Link className="button button-primary" to="/">Return to homepage</Link>
      </div>
    </section>
  )
}

function ScrollToHash() {
  const { hash, pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!hash) {
      document.documentElement.style.scrollBehavior = 'auto'
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
      window.requestAnimationFrame(() => {
        document.documentElement.scrollTop = 0
        document.body.scrollTop = 0
        document.documentElement.style.removeProperty('scroll-behavior')
      })
      return undefined
    }
    if (pathname === '/' && hash === '#book-a-demo') {
      navigate('/book-a-demo', { replace: true })
      return undefined
    }

    const targetId = decodeURIComponent(hash.slice(1))
    const frameId = window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId)
      if (!target) return

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [hash, pathname, navigate])

  return null
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToHash />
      <RouteMetadata />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex="-1">
        <Suspense fallback={<div className="content-page" role="status">Loading page…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/book-a-demo" element={<BookDemo />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy-policy" element={<LegalPolicy type="privacy" />} />
            <Route path="/terms-of-service" element={<LegalPolicy type="terms" />} />
            <Route path="/cookie-policy" element={<LegalPolicy type="cookies" />} />
            <Route path="/data-privacy-security" element={<LegalPolicy type="security" />} />
            <Route path="/refund-policy" element={<LegalPolicy type="refunds" />} />
            <Route path="/legal-contact" element={<LegalPolicy type="contact" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <ScrollToTopAndAskAI />
    </MotionConfig>
  )
}
