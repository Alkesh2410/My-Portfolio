"use client"

import { motion } from "framer-motion"


const education = [
  {
    degree: "MTech (CSE)",
    institution: "IIIT Delhi",
    period: "2024 – Present",
    description: "Pursuing advanced degree in Computer Science Engineering",
    cgpa: "8.10 CGPA",
  },
  {
    degree: "BTech (CSE)",
    institution: "XYZ University",
    period: "2020 – 2024",
    description: "Graduated with distinction in Computer Science Engineering",
    cgpa: "8.50 CGPA",
  },
  {
    degree: "12th (CBSE)",
    institution: "ABC Public School",
    period: "2019 – 2020",
    description: "Science Stream (PCM)",
    cgpa: "92%",
  },
  {
    degree: "10th (CBSE)",
    institution: "ABC Public School",
    period: "2017 – 2018",
    description: "",
    cgpa: "95%",
  },
]

const experiences = [
  {
    role: "Technical Assistant",
    company: "RS Fabrication Works",
    period: "Jan 2025 – Oct 2025",
    description: "Designed full-stack web app for company operations and managed production deployments",
  },
  {
    role: "AWS Solution Architect Intern",
    company: "Virtusa Corporation",
    period: "Jan 2024 – Apr 2024",
    description: "Trained and implemented AWS Cloud architecture design and management",
  },
  {
    role: "AWS & DevOps Intern",
    company: "FOODOSCOPE Pvt Ltd",
    period: "Sep 2023 – Jul 2024",
    description: "Deployed Computational Gastronomy APIs on AWS and integrated CI/CD with GitHub Actions",
  },
]


export function ExperienceTimeline() {
  return (
    <>
      {/* Education Section */}
      <section id="education" className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-16 text-center"
          >
            <span
              className="neon-glow"
              style={{
                backgroundImage: "linear-gradient(135deg, #00FFB2, #00B2FF)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Education
            </span>
          </motion.h2>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-emerald-400 to-blue-400 hidden md:block"></div>

            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`md:flex ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8`}
                >
                  <div className="md:w-1/2"></div>
                  <div className="md:w-1/2 relative">
                    <div className="absolute -left-8 md:left-1/2 md:-translate-x-1/2 top-2 w-6 h-6 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-full border-2 border-black"></div>
                    <div className="bg-gradient-to-r from-emerald-400/10 to-blue-400/10 border border-emerald-400/30 rounded-lg p-6 backdrop-blur-sm hover:border-emerald-400/60 transition-all">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-emerald-500">{edu.degree}</h3>
                          <p className="text-gray-400">{edu.institution}</p>
                        </div>
                        {edu.cgpa && <span className="text-sm text-blue-400 font-mono">{edu.cgpa}</span>}
                      </div>
                      <p className="text-sm text-gray-400 mb-3">{edu.period}</p>
                      <p className="text-gray-300">{edu.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative py-20 px-6">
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
              Experience
            </span>
          </motion.h2>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 to-purple-500 hidden md:block"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`md:flex ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8`}
                >
                  <div className="md:w-1/2"></div>
                  <div className="md:w-1/2 relative">
                    <div className="absolute -left-8 md:left-1/2 md:-translate-x-1/2 top-2 w-6 h-6 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full border-2 border-black"></div>
                    <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg p-6 backdrop-blur-sm hover:border-cyan-500/60 transition-all">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-cyan-400">{exp.role}</h3>
                          <p className="text-gray-400">{exp.company}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-400 mb-3">{exp.period}</p>
                      <p className="text-gray-300">{exp.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
