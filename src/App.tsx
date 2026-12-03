import { Link, NavLink, Route, Routes } from 'react-router'
import About from './pages/About.tsx'
import Home from './pages/Home.tsx'
import NotFound from './pages/NotFound.tsx'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
    isActive
      ? 'bg-black text-white dark:bg-white dark:text-black'
      : 'text-black/70 hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/10'
  }`

function App() {
  return (
    <>
      <header className="flex items-center justify-center gap-2 border-b border-black/10 px-6 py-3 dark:border-white/15">
        <Link to="/" className="mr-2 text-sm font-semibold tracking-tight">
          brownbag-vercel-auth0
        </Link>
        <NavLink to="/" end className={navLinkClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={navLinkClass}>
          About
        </NavLink>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
