"use client"

import { motion } from "framer-motion"

const skillCategories = [
  {
    category: "Languages",
    skills: ["C", "C++", "Python", "JavaScript", "Java"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "TypeScript"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "MongoDB", "SQL", "REST APIs"],
  },
  {
    category: "DevOps & Cloud",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD", "Git"],
  },
  {
    category: "Tools & Platforms",
    skills: ["GitHub", "Redis", "Postman", "VS Code", "Linux"],
  },
  {
    category: "Core Subjects",
    skills: ["DSA", "DBMS", "OS", "Networking", "Security"],
  },
]

export function SkillsArsenal() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  }

  return (
    <section id="skills" className="relative py-20 px-6">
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
            Tech Arsenal
          </span>
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
        >
          {skillCategories.map((cat, index) => (
            <motion.div key={index} variants={itemVariants} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl blur-xl group-hover:from-cyan-500/20 group-hover:to-purple-500/20 transition-all duration-300"></div>
              <div className="relative bg-black border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 transition-all backdrop-blur-sm">
                <h3 className="text-lg font-bold text-cyan-400 mb-4">{cat.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="px-3 py-1 text-sm font-mono bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-gray-300 rounded-lg hover:border-cyan-400 hover:text-cyan-400 transition-all"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
