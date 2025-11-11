"use client"

import { motion } from "framer-motion"

export function AboutSection() {
  return (
    <section id="about" className="relative min-h-screen flex items-center py-20 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span
                className="neon-glow"
                style={{
                  backgroundImage: "linear-gradient(135deg, #00FFFF, #FF00FF)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                About Me
              </span>
            </h2>
            <div className="space-y-4 text-gray-300 text-lg">
              <p>
                I'm Alkesh Pratap, a Full Stack, Cloud, and DevOps Engineer currently pursuing my MTech at IIIT Delhi.
              </p>
              <p>
                Passionate about building scalable systems that live in the cloud, I combine technical expertise with
                creative problem-solving to innovate at the intersection of code, cloud infrastructure, and user
                experience.
              </p>
              <p>
                AWS Certified Solution Architect with hands-on experience in microservices, containerization, and CI/CD
                pipelines.
              </p>
            </div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl opacity-20 blur-3xl"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 to-purple-500/30 rounded-2xl backdrop-blur-sm border border-cyan-500/50">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-cyan-400 mb-2">8.10</div>
                    <p className="text-gray-300 font-mono">MTech CGPA</p>
                    <p className="text-sm text-gray-400 mt-4">IIIT Delhi</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
