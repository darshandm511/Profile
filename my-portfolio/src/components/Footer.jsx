
import { ArrowUp } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-5">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} D M Darshan. All rights reserved.
        </p>

        <div className="flex items-center gap-5 text-slate-400">
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub size={19} />
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin size={19} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="p-2 rounded-lg bg-violet-500/10 hover:bg-violet-500/20"
          >
            <ArrowUp size={18} className="text-violet-400" />
          </a>
        </div>
      </div>
    </footer>
  )
}
