export default function Skills() {
  const SKILLS = [
    { name: 'Motion & Graphic Design', level: 95 },
    { name: '2D Animation', level: 90 },
    { name: 'Typography', level: 85 },
    { name: 'Color Correction', level: 80 },
  ]

  return (
    <section id="skills" className="section reveal">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-center mb-16">
          <div className="max-w-lg">
            <span className="section-label">Capabilities</span>
            <h2 className="section-title">Craft &<br /><span className="text-amber-400">Technique</span></h2>
            <p className="section-subtitle opacity-90">
              Tools of the trade: keyframing, rotoscoping, tracking, color grading, motion typography and frame-by-frame 2D animation — built for cinema and digital screens.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="reveal-stagger card p-6 group">
              <div className="flex justify-between mb-3">
                <span className="serif text-sm text-slate-300">{skill.name}</span>
                <span className="mono text-xs font-bold text-amber-400">{skill.level}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800/50 overflow-hidden">
                <div
                  className="skill-bar h-full bg-amber-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.5)]"
                  data-width={skill.level + '%'}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}