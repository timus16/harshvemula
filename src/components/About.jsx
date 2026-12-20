export default function About() {
  return (
    <section id="about" className="section reveal">
      <div className="container grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <div className="relative h-[420px] w-full rounded-2xl overflow-hidden border border-slate-800/60 group shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent" />
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/G5PZ6jo4s_c?modestbranding=1&rel=0"
              title="Motion Graphics Work"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
              <h3 className="text-2xl font-cinzel text-white mb-1">The Showreel</h3>
              <p className="text-sm text-slate-400 mono">2D Animation · Motion Graphics · VFX</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 reveal-stagger">
          <span className="section-label">Profile</span>
          <h2 className="section-title">About the<br /><span className="text-amber-400">Designer</span></h2>
          <p className="section-subtitle mb-8">
            Motion and graphic design professional with experience across feature films, comedy shows and brand campaigns. Worked as Motion Graphics &amp; VFX artist, Digital artist and Motion Graphics &amp; VFX artist Head on Hindi and Marathi productions — from on-screen typography to end-to-end color correction.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            <div className="p-5 rounded-2xl border border-slate-800/50 bg-surface-2">
              <span className="block mono text-xs text-amber-400 uppercase tracking-widest mb-1">Years Active</span>
              <span className="text-3xl font-cinzel text-white">2020 — Present</span>
            </div>
            <div className="p-5 rounded-2xl border border-slate-800/50 bg-surface-2">
              <span className="block mono text-xs text-amber-400 uppercase tracking-widest mb-1">Major Credits</span>
              <span className="text-3xl font-cinzel text-white">5+ Films &amp; Shows</span>
            </div>
          </div>
          <div className="space-y-4">
            <p className="text-slate-400 leading-relaxed serif">
              “The content of this video showcases the showreel — my work profile across various companies and clients, majorly 2D Animation and Motion Graphics.”
            </p>
            <p className="text-slate-400 leading-relaxed serif text-right mt-2">
              — Harshvardhan Vemula
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}