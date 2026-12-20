import { useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PlayCircle, Film, Mail, ArrowRight } from 'lucide-react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Works from './components/Works'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [modal, setModal] = useState(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.hero-reveal', { y: 60, opacity: 0, stagger: 0.14, duration: 0.9 })
      .from('.hero-reel', { scale: 0.92, opacity: 0, duration: 1 }, '-=0.7')

    gsap.utils.toArray('.reveal').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 60%', toggleActions: 'play none none reverse' },
        y: 40, opacity: 0, duration: 1, ease: 'power3.out',
      })
    })

    gsap.utils.toArray('.reveal-stagger').forEach(el => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 30, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
      })
    })

    gsap.utils.toArray('.skill-bar').forEach(bar => {
      gsap.fromTo(bar, { width: 0 }, {
        scrollTrigger: { trigger: bar, start: 'top 88%', toggleActions: 'play none none reverse' },
        width: bar.dataset.width, duration: 1.2, ease: 'power3.out',
      })
    })
  }, [])

  const openModal = (item) => setModal(item)
  const closeModal = () => setModal(null)

  return (
    <div className="relative min-h-screen bg-cinema text-slate-200 selection:bg-amber-500 selection:text-cinema">
      <div className="film-grain" />
      <div className="spotlight" id="spotlight" />
      <div className="vignette" />
      <div className="scanline" />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Works onOpen={openModal} />
      <Footer />
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6 lg:p-12" onClick={closeModal}>
          <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden rounded-2xl border border-amber-500/30 shadow-2xl" onClick={e => e.stopPropagation()}>
            <button onClick={closeModal} className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full border border-slate-600 bg-black/60 text-slate-300 hover:bg-amber-500 hover:text-cinema transition-colors">&times;</button>
            <div className="flex-1 flex flex-col">
              <div className="relative h-0 w-full overflow-hidden pt-[56.25%] bg-black">
                {modal.videoId ? (
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${modal.videoId}?autoplay=1&modestbranding=1&rel=0`}
                    title={modal.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-600">
                    <Film size={48} className="mb-4 opacity-50" />
                    <p className="text-sm mono">Full clip on external platform</p>
                  </div>
                )}
              </div>
              <div className="p-8 lg:p-12 border-t border-slate-800/50 bg-cinema">
                <div className="flex flex-col lg:flex-row gap-4 justify-between items-end mb-6">
                  <div>
                    <h2 className="text-3xl lg:text-4xl font-cinzel text-white mb-1">{modal.title}</h2>
                    <p className="mono text-xs text-amber-400 uppercase tracking-widest">{modal.role}</p>
                    <p className="mono text-xs text-slate-500 mt-1">{modal.year}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {modal.link && (
                      <a href={modal.link} target="_blank" rel="noopener noreferrer" className="btn">Watch on YouTube <ArrowRight size={16} /></a>
                    )}
                    {modal.drive && (
                      <a href={modal.drive} target="_blank" rel="noopener noreferrer" className="btn-outline">Drive File <ArrowRight size={16} /></a>
                    )}
                  </div>
                </div>
                <p className="text-slate-400 leading-relaxed mb-6">{modal.desc}</p>
                <div className="flex gap-3 text-xs text-slate-500 mono border-t border-slate-800/40 pt-4">
                  <span>Behance</span> <span>•</span> <span>YouTube</span> <span>•</span> <span>LinkedIn</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}