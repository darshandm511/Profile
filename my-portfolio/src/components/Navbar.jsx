
import { useState } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

const links = [
  'Home',
  'About',
  'Skills',
  'Projects',
  'Contact'
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 w-full z-50 glass">
      <div className="section-container h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold">
          <Code2 className="text-violet-400" />
          <span>Dev<span className="text-violet-400">Portfolio.</span></span>
        </a>

        <div className="hidden md:flex gap-8 text-sm text-slate-300">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:text-violet-400 transition"
            >
              {link}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:block px-5 py-2 rounded-full bg-violet-600 hover:bg-violet-500 transition"
        >
          Hire Me
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col gap-5 px-6 pb-6 bg-[#0c1020]">
          {links.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-slate-300 hover:text-violet-400"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
