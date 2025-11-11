"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Google Cloud Microservices E-Commerce",
    description:
      "Polyglot microservices application with 11 services deployed on GKE. Used gRPC, Redis, and Cloud Operations Suite for monitoring.",
    tech: ["Node.js", "Python", "Docker", "Kubernetes", "GCP", "gRPC"],
    highlight: "Compared microservices vs monolithic performance & scalability",
  },
  {
    title: "Social Sphere - Social Media Platform",
    description: "Full-stack social media application with authentication, authorization, and real-time features.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "CSS"],
    highlight: "Deployed on college server with Nginx and PM2",
  },
]

export function ProjectsShowcase() {
  return (
    <section id="projects" className="relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
        >
          <span
            className="neon-glow"
            style={{
              backgroundImage: "linear-gradient(135deg, #00FFFF, #FF00FF)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Featured Projects
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative bg-black border border-cyan-500/30 rounded-xl p-8 hover:border-cyan-500/60 transition-all h-full flex flex-col backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-cyan-400 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all">
                  {project.title}
                </h3>
                <p className="text-gray-300 mb-4 flex-grow">{project.description}</p>
                <p className="text-sm text-purple-400 mb-6 italic">{project.highlight}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-full hover:bg-cyan-500/20 transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-4 py-2 rounded-lg border border-cyan-500/50 text-cyan-400 font-medium hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-4 py-2 rounded-lg border border-purple-500/50 text-purple-400 font-medium hover:shadow-[0_0_15px_rgba(155,93,229,0.3)] transition-all flex items-center justify-center gap-2"
                  >
                    <Github size={16} />
                    Code
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
