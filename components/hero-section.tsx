"use client"

import { Github, Linkedin, Mail, FileText } from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
      <motion.div
        className="text-center z-10 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <p className="text-sm md:text-base text-cyan-400 font-mono mb-4 tracking-widest uppercase">
            Hello, I'm
          </p>
        </motion.div>

        <div className="relative inline-block mb-8">
          {/* Glowing blue box for name */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500 opacity-40 rounded-2xl blur-2xl -z-10"></div>
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold px-8 py-4 neon-glow whitespace-nowrap rounded-2xl"
            style={{
              backgroundImage: "linear-gradient(90deg, #FFD700, #FFB347, #FF5E62, #A770EF)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "blue",
            }}
          >
            Alkesh Pratap
          </motion.h1>
        </div>

        <motion.h2
          variants={itemVariants}
          className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 neon-glow"
          style={{
            backgroundImage: "linear-gradient(135deg, #00FFFF, #FF00FF, #08F7FE)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Full Stack • Cloud • DevOps
        </motion.h2>

        <motion.p variants={itemVariants} className="text-lg md:text-2xl text-gray-300 mb-8 font-light">
          Innovating at the intersection of Cloud, Code, and Creativity
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          MTech @ IIIT Delhi | AWS Solution Architect | Building scalable systems that live in the cloud
        </motion.p>

        <motion.div variants={itemVariants} className="flex justify-center gap-6 mb-12">
          <a
            href="https://github.com/Alkesh2410"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg border border-cyan-500/30 hover:border-cyan-400 text-cyan-400 hover:text-cyan-300 transition-all hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] float"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg border border-purple-500/30 hover:border-purple-400 text-purple-400 hover:text-purple-300 transition-all hover:shadow-[0_0_20px_rgba(155,93,229,0.3)] float"
            style={{ animationDelay: "0.1s" }}
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:alkesh24010@iiitd.ac.in"
            className="p-3 rounded-lg border border-pink-500/30 hover:border-pink-400 text-pink-400 hover:text-pink-300 transition-all hover:shadow-[0_0_20px_rgba(255,0,255,0.3)] float"
            style={{ animationDelay: "0.2s" }}
          >
            <Mail size={24} />
          </a>
          <a
            href="#"
            className="p-3 rounded-lg border border-blue-400/30 hover:border-blue-300 text-blue-400 hover:text-blue-300 transition-all hover:shadow-[0_0_20px_rgba(8,247,254,0.3)] float"
            style={{ animationDelay: "0.3s" }}
          >
            <FileText size={24} />
          </a>
        </motion.div>

        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(0,255,255,0.4)] transition-all"
        >
          View My Work
        </motion.button>
      </motion.div>
    </section>
  )
}
