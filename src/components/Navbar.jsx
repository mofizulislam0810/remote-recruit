import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Button from './ui/Button'
import Container from './ui/Container'
import Logo from './ui/Logo'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${
        scrolled ? 'bg-[#0d1f6e]/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.25)]' : 'bg-transparent'
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-[68px]">
          <Logo markSize={38} />

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-white text-[15px] font-medium no-underline hover:text-[#06b6d4] transition-colors">
              Sign In
            </a>
            <Button as="a" href="#" variant="signup" size="sm">
              Sign Up
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[#0d1f6e]/98 backdrop-blur-md ${
          menuOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-5 flex flex-col gap-4">
          <a href="#features" className="text-white/80 text-sm font-medium no-underline hover:text-[#06b6d4] transition-colors" onClick={() => setMenuOpen(false)}>Features</a>
          <a href="#how-it-works" className="text-white/80 text-sm font-medium no-underline hover:text-[#06b6d4] transition-colors" onClick={() => setMenuOpen(false)}>How It Works</a>
          <a href="#faq" className="text-white/80 text-sm font-medium no-underline hover:text-[#06b6d4] transition-colors" onClick={() => setMenuOpen(false)}>FAQ</a>
          <div className="flex items-center gap-4 pt-1">
            <a href="#" className="text-white text-sm font-medium no-underline hover:text-[#06b6d4] transition-colors">Sign In</a>
            <Button as="a" href="#" variant="signup" size="sm">Sign Up</Button>
          </div>
        </div>
      </div>
    </header>
  )
}
