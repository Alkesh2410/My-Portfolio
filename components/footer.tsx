"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react"
import { AnimatedWave } from "./animated-wave"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <footer className="relative bg-black border-t border-cyan-500/20">
      <AnimatedWave />

      <div className="relative py-20 px-6 bg-gradient-to-b from-transparent via-black/50 to-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid md:grid-cols-4 gap-12 mb-16"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
          >
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-bold text-cyan-400 mb-6">Navigation</h3>
              <ul className="space-y-3">
                {["About", "Experience", "Projects", "Skills", "Contact"].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-cyan-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-bold text-purple-400 mb-6">Social</h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://github.com/Alkesh2410"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2"
                  >
                    <Github size={16} /> GitHub
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors flex items-center gap-2">
                    <Linkedin size={16} /> LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:alkesh24010@iiitd.ac.in"
                    className="text-gray-400 hover:text-pink-400 transition-colors flex items-center gap-2"
                  >
                    <Mail size={16} /> Email
                  </a>
                </li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-bold text-blue-400 mb-6">Tech Stack</h3>
              <ul className="space-y-2 text-sm">
                <li className="text-gray-400">React & Next.js</li>
                <li className="text-gray-400">Tailwind CSS</li>
                <li className="text-gray-400">Node.js & Express</li>
                <li className="text-gray-400">AWS & GCP</li>
                <li className="text-gray-400">Docker & Kubernetes</li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-bold text-pink-400 mb-6">Location</h3>
              <p className="text-gray-400 mb-4">Hyderabad, Telangana</p>
              <p className="text-gray-400 mb-4">India</p>
              <p className="text-sm text-gray-500">IIIT Delhi, MTech CSE</p>
            </motion.div>
          </motion.div>

          <div className="border-t border-cyan-500/20 pt-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex flex-col md:flex-row items-center justify-between gap-6"
            >
              <div className="text-center md:text-left">
                <p className="text-gray-400 text-sm mb-2">Built with React, Next.js & Tailwind CSS</p>
                <p className="text-gray-500 text-xs">Designed for innovation • Deployed to the cloud</p>
              </div>

              <motion.div className="flex gap-4" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}>
                <a
                  href="#"
                  className="px-4 py-2 rounded-lg border border-cyan-500/50 text-cyan-400 text-sm hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all inline-flex items-center gap-2"
                >
                  <ExternalLink size={14} />
                  Website
                </a>
                <a
                  href="https://github.com/Alkesh2410"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg border border-purple-500/50 text-purple-400 text-sm hover:shadow-[0_0_15px_rgba(155,93,229,0.3)] transition-all inline-flex items-center gap-2"
                >
                  <Github size={14} />
                  Source
                </a>
              </motion.div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center text-gray-600 text-xs mt-8"
            >
              Copyright © {currentYear} Alkesh Pratap. All rights reserved.
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  )
}
