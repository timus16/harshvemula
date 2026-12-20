import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Menu, PlayCircle, ArrowRight } from 'lucide-react'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const handleMove = (e) => {
      const spot = document.getElementById('spotlight')
      if (spot) spot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const el = navRef.current
      if (!el) return
      el.className = window.scrollY > 20
        ? 'fixed top-0 left-0 right-0 z-40 border-b border-slate-800/50 bg-black/80 backdrop-blur-md transition-colors'
        : 'fixed top-0 left-0 right-0 z-40 border-b border-slate-800/20 bg-black/60 backdrop-blur-md transition-colors'
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
  }, [])

  return (
    <nav ref={navRef} className="fixed top-0 left-0 right-0 z-40 border-b border-slate-800/20 bg-black/60 backdrop-blur-md transition-colors">
      <div className="container flex items-center justify-between px-4 lg:px-8 py-4">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
          <span className="font-cinzel text-xl font-bold text-white tracking-widest">HV.</span>
          <span className="hidden sm:inline mono text-xs text-slate-400 mt-1">MOTION DESIGN</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="mono text-xs text-slate-400 hover:text-amber-400 transition-colors uppercase tracking-widest"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="https://www.behance.net/harshvemula" target="_blank" rel="noopener noreferrer" className="btn-outline hidden sm:flex">
            <PlayCircle size={14} className="mr-2" /> Reel
          </a>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-slate-400 hover:text-white">
            <Menu size={20} />
          </button>
        </div>
      </div>

      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
        className="md:hidden absolute top-full left-0 right-0 border-t border-slate-800/50 bg-black/90 backdrop-blur-md z-30 py-6"
      >
        <div className="container flex flex-col gap-3 px-4 lg:px-8">
          {LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="block mono text-sm text-slate-300 py-3 hover:text-amber-400 hover:bg-slate-800/40 rounded-lg transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="https://www.behance.net/harshvemula" target="_blank" rel="noopener noreferrer" className="btn w-full mt-4">
            View Showreel <ArrowRight size={16} />
          </a>
        </div>
      </motion.nav>
    </nav>
  )
}