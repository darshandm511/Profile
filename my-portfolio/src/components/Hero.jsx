
import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-20"
    >
      <div className="absolute w-80 h-80 bg-violet-600/20 blur-[120px] rounded-full top-20 left-10" />
      <div className="absolute w-80 h-80 bg-blue-500/20 blur-[120px] rounded-full bottom-10 right-10" />

      <div className="section-container relative grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-violet-400 font-medium mb-5">
            Hello, I'm
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
            D M Darshan
            <br />
            <span className="gradient-text">
              Python Full Stack
            </span>
            <br />
            Developer.
          </h1>

          <p className="text-slate-400 mt-7 max-w-lg leading-8">
            A passionate fresher and aspiring Full Stack Developer.
            I build modern, responsive web applications and enjoy
            turning ideas into real-world digital experiences.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-violet-600 hover:bg-violet-500 transition"
            >
              View Projects <ArrowRight size={18} />
            </a>

            <a
              href="/2026.pdf"
              download="My-Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-slate-600 hover:border-violet-400 transition"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          <div className="flex gap-5 mt-10 text-slate-400">
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub size={22} className="hover:text-violet-400 transition" />            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin size={22} className="hover:text-violet-400 transition" />            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">

            {/* Background Glow */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-600 to-blue-500 blur-2xl opacity-30 animate-pulse" />

            {/* Profile Image */}
            <div className="relative w-full h-full rounded-full overflow-hidden border border-violet-400/30">
              <img
                src="/darshan photo.jpeg"
                alt="Darshan Profile"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
