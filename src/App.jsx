import { Suspense, lazy, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ScrollProgress } from './components/Background'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Industries from './pages/Industries'
import Technologies from './pages/Technologies'
import Process from './pages/Process'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Faq from './pages/Faq'
import Contact from './pages/Contact'
import { NotFound, Privacy, Terms } from './pages/Legal'

const AdminApp = lazy(() => import('./admin/AdminApp'))

const routes = [
  ['/', Home], ['/about', About], ['/services', Services], ['/industries', Industries],
  ['/technologies', Technologies], ['/process', Process], ['/blog', Blog], ['/blog/:slug', BlogPost],
  ['/faq', Faq], ['/contact', Contact], ['/privacy-policy', Privacy], ['/terms', Terms], ['*', NotFound],
]

function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </motion.main>
  )
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])

  // Admin panel: separate layout, loaded only when visited
  if (location.pathname === '/admin' || location.pathname.startsWith('/admin/')) {
    return (
      <Suspense fallback={<div className="grid min-h-screen place-items-center bg-canvas"><span className="h-8 w-8 animate-spin rounded-full border-2 border-brand border-t-transparent" /></div>}>
        <Routes><Route path="/admin/*" element={<AdminApp />} /></Routes>
      </Suspense>
    )
  }

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {routes.map(([path, C]) => <Route key={path} path={path} element={<Page><C /></Page>} />)}
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  )
}
