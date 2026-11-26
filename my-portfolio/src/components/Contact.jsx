
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail, MapPin, Send
} from 'lucide-react'

import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    )

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )

    window.location.href =
      `mailto:yourmail@example.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="section-padding bg-[#0b0f1c]">
      <div className="section-container">
        <div className="text-center mb-14">
          <p className="text-violet-400 mb-3">LET'S CONNECT</p>
          <h2 className="text-4xl font-bold">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-400 mt-4">
            Have an opportunity or project in mind? Let's talk.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-4">
                Let's work together
              </h3>
              <p className="text-slate-400 leading-8">
                I'm open to entry-level opportunities,
                internships and exciting collaborations.
                Feel free to contact me.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-4 rounded-xl bg-violet-500/10">
                <Mail className="text-violet-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Email</p>
                <p>darshandm511@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-4 rounded-xl bg-violet-500/10">
                <MapPin className="text-violet-400" />
              </div>
              <div>
                <p className="text-slate-400 text-sm">Location</p>
                <p>Bengaluru , India</p>
              </div>
            </div>

            <div className="flex gap-5 text-slate-400">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                <FaGithub size={22} />
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FaLinkedin size={22} />
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-7 rounded-2xl space-y-5"
          >
            <div>
              <label htmlFor="name" className="block mb-2 text-sm">
                Your Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full p-3 rounded-lg bg-[#101729] border border-white/10 outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-sm">
                Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="Enter your email"
                className="w-full p-3 rounded-lg bg-[#101729] border border-white/10 outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 text-sm">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Write your message..."
                className="w-full p-3 rounded-lg bg-[#101729] border border-white/10 outline-none focus:border-violet-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 p-3 rounded-lg bg-violet-600 hover:bg-violet-500 transition"
            >
              Send Message <Send size={18} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
