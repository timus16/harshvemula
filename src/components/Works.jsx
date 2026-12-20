import { motion } from 'framer-motion'
import { Film, Play, ArrowRight, PlayCircle, Link } from 'lucide-react'

const WORKS = [
  {
    id: 'allmostfit',
    title: 'ALL MOST FIT',
    role: 'Motion Graphics & VFX Artist Head',
    year: 'Comedy Show',
    desc: 'Led motion graphics and VFX for this comedy show — titles, lower-thirds, transitions and on-screen graphics across episodes.',
    link: 'https://www.youtube.com/watch?v=NzFUYs5uXVs',
    videoId: 'NzFUYs5uXVs',
  },
  {
    id: 'krula',
    title: 'KRULA TO VENGURLA',
    role: 'Motion Graphics & VFX Artist',
    year: 'Upcoming Marathi Film',
    desc: 'Motion graphics and visual effects for an upcoming Marathi feature film.',
    link: 'https://www.youtube.com/results?search_query=Krula+to+Vengurla+Marathi+film',
  },
  {
    id: 'kho-gaye',
    title: 'KHO GAYE HUM KAHAN',
    role: 'Digital Artist',
    year: '2023 · Netflix Film',
    desc: 'Digital artistry for the Netflix coming-of-age film — screen graphics and motion elements.',
    link: 'https://www.youtube.com/results?search_query=Kho+Gaye+Hum+Kahan+motion+graphics',
  },
  {
    id: 'jawan',
    title: 'JAWAN',
    role: 'Digital Artist',
    year: '2023 · Feature Film',
    desc: 'Digital artist on one of the biggest pan-Indian action films of the year.',
    link: 'https://www.youtube.com/results?search_query=Jawan+film+VFX+breakdown',
  },
  {
    id: 'motichoor',
    title: 'MOTICHOOR CHAKNACHOOR',
    role: 'Motion Graphics & VFX Artist',
    year: 'Feature Film',
    desc: 'Motion graphics and VFX artistry for the Nawazuddin Siddiqui starrer feature film.',
    link: 'https://www.youtube.com/results?search_query=Motichoor+Chaknachoor+motion+graphics',
  },
  {
    id: 'old3d',
    title: '3D OLD WORK',
    role: '3D Motion · Legacy Reel',
    year: 'Earlier work',
    desc: 'Earlier 3D motion work from the early years of the career.',
    link: 'https://www.youtube.com/watch?v=xvUz2ivNOGk',
    drive: 'https://drive.google.com/file/d/1u-WkKzKDivkCDWDgYA7owQm75CafucDh',
    videoId: 'xvUz2ivNOGk',
  },
]

export default function Works({ onOpen }) {
  return (
    <section id="work" className="section reveal">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-8 justify-between items-end mb-16">
          <div>
            <span className="section-label">Filmography</span>
            <h2 className="section-title">On Screen<br /><span className="text-amber-400">Credits</span></h2>
            <p className="section-subtitle opacity-90">
              Motion graphics, VFX and digital art across Hindi and Marathi cinema, comedy and brand work.
            </p>
          </div>
          <a href="https://www.behance.net/harshvemula" target="_blank" rel="noopener noreferrer" className="btn">
            Full Portfolio on Behance <ArrowRight size={16} />
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-6 reveal-stagger">
          {WORKS.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              className="card cursor-pointer group"
              onClick={() => onOpen(item)}
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-amber-500 text-cinema flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.7)] animate-pulse">
                    <Play size={20} className="ml-0.5" />
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                <img
                  src={`https://img.youtube.com/vi/${item.videoId || item.title.toLowerCase().replace(/\s+/g, '')}/maxresdefault.jpg`}
                  alt={item.title}
                  className="dolly-img w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-cinzel text-white text-lg">{item.title}</h3>
                  <span className="mono text-[10px] text-amber-400 uppercase tracking-widest bg-amber-500/10 px-2 py-0.5 rounded">{item.year}</span>
                </div>
                <p className="mono text-xs text-slate-400 mb-4">{item.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">{item.desc}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500 mono">
                  <PlayCircle size={14} /> <span>Watch project</span> <ArrowRight size={14} className="opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}