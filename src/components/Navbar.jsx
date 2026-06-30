import { navMenu } from '../assets/asstes'
import { FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi'
import { useState, useEffect } from 'react'

const Navbar = () => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') || 'dark'
    }
    return 'dark'
  })

  // ✅ new state for mobile menu open/close
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const root = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const handleNavClick = (e, item) => {
    e.preventDefault()
    const targetId = item.toLowerCase().replace(/\s+/g, '-')
    const section = document.getElementById(targetId)
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false) // ✅ close mobile menu after clicking a link
  }

  return (
    <div className="fixed w-full py-4 z-50 text-zinc-800 dark:text-gray-100 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">

          {/* Left: Logo */}
          <div className="flex items-center gap-2">
            <img src="/navbar-logo.png" alt="Kamran logo" className="w-10 h-10" />
          </div>

          {/* Middle: Nav Links (desktop only) */}
          <div className="hidden md:flex space-x-8 border border-gray-200 dark:border-gray-700 rounded-full px-10 py-4 bg-white/50 dark:bg-zinc-800/50 backdrop-blur-sm">
            {navMenu.map((item, index) => (
              <a
                key={index}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={(e) => handleNavClick(e, item)}
                className="hover:text-teal-600 dark:hover:text-[#00A896] transition-colors capitalize font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right: Theme Toggle (desktop) + Hamburger (mobile) */}
          <div className="flex items-center gap-4">
            {/* Theme toggle - visible on all screens */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-all duration-300 focus:outline-none border border-gray-200 dark:border-zinc-700"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? (
                <FiMoon className="w-5 h-5 text-gray-800" />
              ) : (
                <FiSun className="w-5 h-5 text-yellow-400" />
              )}
            </button>

            {/* ✅ Hamburger button - mobile/tablet only */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2.5 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-all duration-300 focus:outline-none border border-gray-200 dark:border-zinc-700"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* ✅ Mobile dropdown menu - only renders on md and below */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 flex flex-col items-center gap-4 border border-gray-200 dark:border-gray-700 rounded-2xl py-6 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-sm">
            {navMenu.map((item, index) => (
              <a
                key={index}
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={(e) => handleNavClick(e, item)}
                className="hover:text-teal-600 dark:hover:text-[#00A896] transition-colors capitalize font-medium text-lg"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar