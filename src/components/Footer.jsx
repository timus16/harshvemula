export default function Footer() {
  const SOCIAL = [
    { name: 'Behance', url: 'https://www.behance.net/harshvemula' },
    { name: 'YouTube', url: 'https://www.youtube.com/@harshvemula' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/harshvardhan-vemula-9188a8212?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app' },
  ]

  return (
    <footer className="border-t border-slate-800/40 bg-cinema py-16 lg:py-24">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12 justify-between items-end mb-16 border-b border-slate-800/30 pb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
            <span className="font-cinzel text-xl font-bold text-white tracking-widest">HV.</span>
          </div>
          <p className="text-slate-500 text-sm max-w-lg leading-relaxed">
            Motion Designer · 2D Animator · Motion Graphics &amp; VFX Artist.
            Based on work across Jawan, Motichoor Chaknachoor, Kho Gaye Hum Kahan, Krula to Vengurla and All Most Fit.
          </p>
          <div className="flex gap-4">
            {SOCIAL.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded border border-slate-600 bg-black/40 flex items-center justify-center text-slate-400 text-sm hover:border-amber-500 hover:text-amber-400 hover:shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all group relative overflow-hidden">
                <span className="mono font-bold">{s.name[0]}{s.name[1]}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="grid md:grid-cols-4 gap-8 text-slate-500 text-sm mb-12">
          <div className="flex flex-col gap-2">
            <span className="text-white font-mono text-xs uppercase tracking-widest">Work</span>
            <a href="#work" className="hover:text-amber-400 transition-colors">Film Credits</a>
            <a href="https://www.behance.net/harshvemula" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">Behance Portfolio</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-white font-mono text-xs uppercase tracking-widest">Watch</span>
            <a href="https://www.youtube.com/@harshvemula" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">YouTube Channel</a>
            <a href="https://www.youtube.com/watch?v=NzFUYs5uXVs" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">All Most Fit</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-white font-mono text-xs uppercase tracking-widest">Skills</span>
            <a href="#skills" className="hover:text-amber-400 transition-colors">Motion Design</a>
            <a href="#skills" className="hover:text-amber-400 transition-colors">2D Animation</a>
            <a href="#skills" className="hover:text-amber-400 transition-colors">Typography · Color</a>
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-white font-mono text-xs uppercase tracking-widest">Connect</span>
            <a href="https://www.linkedin.com/in/harshvardhan-vemula-9188a8212?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">LinkedIn</a>
            <a href="https://www.behance.net/harshvemula" target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors">Behance</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center text-xs text-slate-600 mono border-t border-slate-800/30 pt-8">
          <span>© {new Date().getFullYear()} Harshvardhan Vemula — Motion Design</span>
          <span className="flex gap-6">
            <span>Cinematic UI · Nolan-inspired</span>
            <span>Built with React · Tailwind · GSAP · Framer Motion</span>
          </span>
        </div>
      </div>
    </footer>
  )
}