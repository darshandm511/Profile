
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    title: 'E-Commerce Website',
    description:
      'A responsive shopping platform with product listings, cart functionality and a modern user interface.',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
    github: 'https://github.com/',
    demo: 'https://example.com/'
  },
  {
    title: 'Task Management App',
    description:
      'A productivity application to create, organize and track daily tasks with an intuitive interface.',
    tech: ['React', 'CSS', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800',
    github: 'https://github.com/',
    demo: 'https://example.com/'
  },
  {
    title: 'Weather Dashboard',
    description:
      'A weather application that displays current weather conditions and forecasts using an API.',
    tech: ['React', 'API', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800',
    github: 'https://github.com/',
    demo: 'https://example.com/'
  }
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-14">
          <p className="text-violet-400 mb-3">MY RECENT WORK</p>
          <h2 className="text-4xl font-bold">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 mt-4">
            Some projects that showcase my development skills.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 transition duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm leading-7 min-h-20">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 my-5">
                  {project.tech.map(technology => (
                    <span
                      key={technology}
                      className="text-xs px-3 py-1 rounded-full bg-violet-500/10 text-violet-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="flex gap-5 border-t border-white/10 pt-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-300 hover:text-violet-400"
                  >
                    <FaGithub size={17} /> GitHub
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm text-slate-300 hover:text-violet-400"
                  >
                    <ExternalLink size={17} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
