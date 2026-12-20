import { motion, useInView } from 'framer-motion'
import { Play, Film } from 'lucide-react'

export default function Hero() {
  const ref = useInView({ once: true, margin: '-100px' })

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center reveal hero-reveal">
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ scale: [1, 1.04], opacity: [0.35, 0.5] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 8, yoyo: true }}
          className="absolute -inset-0.5 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent blur-[40px] pointer-events-none"
        />
      </div>

      <div className="relative z-10 w-full max-w-5xl px-4 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={ref ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-px h-3 bg-amber-500" />
            <span className="mono text-xs text-amber-400 uppercase tracking-[0.4em]">SHOWREEL — MOTION DESIGNER</span>
            <span className="w-px h-3 bg-amber-500" />
          </div>
          <h1 className="text-5xl lg:text-8xl font-cinzel font-bold text-white mb-4 leading-[0.9] glitch-wrap" data-text="HARSHVARDHAN VEMULA">
            <span className="glitch" data-text="HARSHVARDHAN VEMULA">HARSHVARDHAN VEMULA</span>
          </h1>
          <p className="text-xl lg:text-2xl text-slate-300 mb-8 max-w-2xl mx-auto serif italic tracking-wide">
            Motion Graphics · 2D Animation · Typography · Color Correction<br />
            <span className="block mt-3 mono text-xs text-slate-500 text-[12px] lg:text-xs uppercase tracking-widest">Featured work: Jawan · Motichoor Chaknachoor · Kho Gaye Hum Kahan · Krula to Vengurla · All Most Fit</span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-6 items-start hero-reveal">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={ref ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="md:col-span-7 relative aspect-video rounded-2xl border border-slate-700 overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.6)] group"
          >
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <button
                className="relative w-20 h-20 rounded-full bg-amber-500 text-cinema flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.6)] hover:scale-105 transition-transform group-hover:ring-8 group-hover:ring-amber-500/30"
                onClick={() => {
                  const el = document.getElementById('work')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <Play size={32} className="ml-1" />
              </button>
            </div>
            <iframe
              id="showreel-embed"
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/LvVK1UK1_x8?list=PLBY5lGGMWeqMmTtwknCDcisf3lq3xdJ9c&modestbranding=1&rel=0"
              title="Harshvardhan Vemula Showreel"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
            <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur border border-amber-500/30">
              <Film size={14} className="text-amber-400" />
              <span className="mono text-xs text-slate-200">Showreel Playlist</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={ref ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="md:col-span-5 flex flex-col gap-4"
          >
            <div className="rounded-xl border border-slate-700 bg-surface-2 p-5">
              <h3 className="text-sm font-cinzel text-amber-400 uppercase tracking-widest mb-3">Selected skills</h3>
              <ul className="space-y-2">
                {['Motion & Graphic Design', '2D Animation', 'Typography', 'Color Correction'].map((skill, i) => (
                  <li key={skill} className="flex justify-between items-center text-sm text-slate-300">
                    <span className="serif">{skill}</span>
                    <span className="w-px h-3 bg-amber-500" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href="https://www.behance.net/harshvemula" target="_blank" rel="noopener noreferrer" className="btn flex-1 justify-center">
                Behance
              </a>
              <button className="btn-outline flex-1 justify-center" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>
                Film Work
              </button>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 hero-reveal">
          <motion.div
            initial={{ opacity: 0 }}
            animate={ref ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="marquee"
          >
            <div className="marquee-track flex-wrap">
              {['HARSHVARDHAN VEMULA', 'MOTION DESIGNER', 'MOTION GRAPHICS', '2D ANIMATION', 'TYPOGRAPHY', 'COLOR CORRECTION', 'SHOWREEL 2026'].map((line, i) => (
                <span key={i} className="mono text-xs text-slate-500 uppercase tracking-widest whitespace-nowrap">{line}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}