"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

const navItems = ["About", "Experience", "Projects", "Skills", "Contact"]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("About")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-cyan-500/20" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div
          className="text-xl font-bold neon-glow"
          style={{
            backgroundImage: "linear-gradient(135deg, #00FFFF, #FF00FF)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
        >
          AP
        </motion.div>

        <div className="hidden md:flex gap-8">
          {navItems.map((item, index) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative group text-sm font-medium"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <span
                className={`transition-colors ${
                  activeSection === item ? "text-cyan-400" : "text-gray-400 group-hover:text-cyan-400"
                }`}
              >
                {item}
              </span>
              {activeSection === item && (
                <motion.div
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-purple-500"
                  layoutId="underline"
                />
              )}
            </motion.a>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 rounded-lg border border-cyan-500/50 text-cyan-400 text-sm font-medium hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all"
        >
          Resume
        </motion.button>
      </div>
    </motion.nav>
  )
}
