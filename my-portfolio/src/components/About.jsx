
import { motion } from 'framer-motion'
import { Code2, Lightbulb, Rocket } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    text: 'Writing maintainable and reusable code.'
  },
  {
    icon: Lightbulb,
    title: 'Problem Solving',
    text: 'Enjoy learning and solving challenges.'
  },
  {
    icon: Rocket,
    title: 'Continuous Learning',
    text: 'Always exploring modern technologies.'
  }
]

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-violet-400 mb-3">GET TO KNOW ME</p>
          <h2 className="text-4xl font-bold mb-8">
            About <span className="gradient-text">Me</span>
          </h2>

          <p className="text-slate-400 leading-8 max-w-3xl">
            I'm an enthusiastic aspiring Full Stack Developer
            with a strong interest in building interactive and
            user-friendly web applications. I enjoy working with
            React on the frontend and learning backend technologies
            to create complete web solutions. I'm looking forward
            to starting my professional journey and contributing
            to meaningful projects.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5 mt-12">
          {highlights.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="glass p-7 rounded-2xl hover:-translate-y-2 transition duration-300"
              >
                <Icon className="text-violet-400 mb-5" size={30} />
                <h3 className="text-xl font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-400">{item.text}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
