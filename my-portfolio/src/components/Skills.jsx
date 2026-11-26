
import { motion } from 'framer-motion'
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact,
  FaNodeJs, FaGitAlt, FaDatabase
} from 'react-icons/fa'
import { SiTailwindcss, SiExpress, SiMongodb } from 'react-icons/si'

const skills = [
  { name: 'HTML5', icon: FaHtml5, color: 'text-orange-500' },
  { name: 'CSS3', icon: FaCss3Alt, color: 'text-blue-500' },
  { name: 'JavaScript', icon: FaJs, color: 'text-yellow-400' },
  { name: 'React', icon: FaReact, color: 'text-cyan-400' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-300' },
  { name: 'Node.js', icon: FaNodeJs, color: 'text-green-500' },
  { name: 'Express.js', icon: SiExpress, color: 'text-slate-300' },
  { name: 'MongoDB', icon: SiMongodb, color: 'text-green-400' },
  { name: 'Git', icon: FaGitAlt, color: 'text-orange-400' },
  { name: 'Database', icon: FaDatabase, color: 'text-blue-400' }
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-[#0b0f1c]">
      <div className="section-container">
        <div className="text-center mb-14">
          <p className="text-violet-400 mb-3">MY EXPERTISE</p>
          <h2 className="text-4xl font-bold">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          {skills.map((skill, index) => {
            const Icon = skill.icon

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="glass rounded-2xl p-6 flex flex-col items-center gap-4 hover:border-violet-500/50 hover:-translate-y-2 transition duration-300"
              >
                <Icon className={skill.color} size={42} />
                <span className="text-sm text-slate-300">
                  {skill.name}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
