import { Link, NavLink, Route, Routes } from 'react-router'
import AuthControls from './components/AuthControls.tsx'
import ProtectedRoute from './auth/ProtectedRoute.tsx'
import About from './pages/About.tsx'
import AuthCallback from './pages/AuthCallback.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'
import Profile from './pages/Profile.tsx'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-black text-white dark:bg-white dark:text-black'
      : 'text-black/70 hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/10'
  }`

function App() {
  return (
    <>
      <header className="flex items-center justify-between gap-4 border-b border-black/10 px-6 py-3 dark:border-white/15">
        <div className="flex items-center gap-2">
          <Link to="/" className="mr-2 text-sm font-semibold tracking-tight">
            brownbag-vercel-auth0
          </Link>
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/profile" className={navLinkClass}>
            Profile
          </NavLink>
        </div>
        <AuthControls />
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* Auth0 redirects back here with the authorization code. The provider
            exchanges it, then onRedirectCallback sends the user onward. */}
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
