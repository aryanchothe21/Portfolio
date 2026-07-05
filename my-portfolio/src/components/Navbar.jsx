import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Logo from '../assets/Logo.png'
import OverlayMenu from './OverlayMenu'

const navLinks = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Education', id: 'education' },
  { name: 'Certifications', id: 'certifications' },
  { name: 'Contact', id: 'contact' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto'
  }, [isOpen])

  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-[#302b63]/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
          {/* Logo + Name */}
          <button onClick={() => scrollToSection('home')} className="flex items-center gap-2">
            <img src={Logo} alt="Logo" className="h-10 w-10 object-contain" />
            <span className="text-white text-xl font-bold tracking-wide">ARYAN</span>
          </button>

          {/* Desktop nav list */}
          <ul className="hidden md:flex items-center gap-8 text-white font-medium">
            {navLinks.map((link, i) => (
              <motion.li
                key={link.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.4 }}
              >
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="relative transition-colors hover:text-[#00bf8f] after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[#00bf8f] after:transition-all hover:after:w-full"
                >
                  {link.name}
                </button>
              </motion.li>
            ))}
          </ul>

          {/* Right side: Reach Out button + hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => scrollToSection('contact')}
              className="gradient text-white text-sm md:text-base font-semibold px-4 py-2 md:px-6 md:py-2.5 rounded-full shadow-md hover:scale-105 transition-transform"
            >
              Reach Out
            </button>

            <button
              className="md:hidden relative z-[60] w-8 h-6 flex flex-col justify-between"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 10 } : { rotate: 0, y: 0 }}
                className="block h-[2px] w-full bg-white rounded"
              />
              <motion.span
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block h-[2px] w-full bg-white rounded"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -10 } : { rotate: 0, y: 0 }}
                className="block h-[2px] w-full bg-white rounded"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      <OverlayMenu isOpen={isOpen} navLinks={navLinks} onNavigate={scrollToSection} />
    </>
  )
}

export default Navbar