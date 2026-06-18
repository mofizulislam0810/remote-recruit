import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0f2060]/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-[#06b6d4] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-lg leading-none">R</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-white font-bold text-base">Remote</span>
              <span className="text-[#06b6d4] font-bold text-base -mt-1">Recruit</span>
            </div>
          </a>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/80 hover:text-white text-sm font-medium transition-colors duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#06b6d4] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#"
              className="text-white text-sm font-medium hover:text-[#06b6d4] transition-colors duration-200"
            >
              Sign In
            </a>
            <a
              href="#"
              className="px-5 py-2 rounded-full border-2 border-[#06b6d4] text-[#06b6d4] text-sm font-semibold hover:bg-[#06b6d4] hover:text-white transition-all duration-200 btn-glow"
            >
              Sign Up
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-[#0f2060]/98 backdrop-blur-md border-t border-white/10`}
      >
        <div className="px-4 pt-4 pb-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/80 hover:text-[#06b6d4] text-sm font-medium py-2 border-b border-white/10 last:border-0 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-2">
            <a href="#" className="text-center text-white text-sm font-medium py-2 hover:text-[#06b6d4] transition-colors">
              Sign In
            </a>
            <a href="#" className="text-center px-5 py-2.5 rounded-full border-2 border-[#06b6d4] text-[#06b6d4] text-sm font-semibold hover:bg-[#06b6d4] hover:text-white transition-all">
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
