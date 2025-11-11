"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"

type InputState = "name" | "email" | "message" | "sending" | "success"

export function TerminalContact() {
  const [state, setState] = useState<InputState>("name")
  const [inputs, setInputs] = useState({ name: "", email: "", message: "" })
  const [isSending, setIsSending] = useState(false)
  const terminalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [state, inputs])

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      if (state === "name" && inputs.name) {
        setState("email")
      } else if (state === "email" && inputs.email) {
        setState("message")
      } else if (state === "message" && inputs.message) {
        handleSubmit()
      }
    }
  }

  const handleSubmit = async () => {
    setIsSending(true)
    setState("sending")

    // Simulate sending
    setTimeout(() => {
      setState("success")
      setIsSending(false)
    }, 2000)
  }

  const renderPrompt = () => {
    switch (state) {
      case "name":
        return (
          <div className="flex items-center gap-2">
            <span className="text-cyan-400">$</span>
            <span className="text-gray-300">Enter your name</span>
            <input
              type="text"
              value={inputs.name}
              onChange={(e) => setInputs({ ...inputs, name: e.target.value })}
              onKeyPress={handleKeyPress}
              className="bg-transparent border-b border-cyan-400 outline-none text-cyan-400 flex-1 font-mono"
              placeholder="Visitor"
            />
          </div>
        )
      case "email":
        return (
          <div className="flex items-center gap-2">
            <span className="text-cyan-400">$</span>
            <span className="text-gray-300">Enter your email</span>
            <input
              type="email"
              autoFocus
              value={inputs.email}
              onChange={(e) => setInputs({ ...inputs, email: e.target.value })}
              onKeyPress={handleKeyPress}
              className="bg-transparent border-b border-cyan-400 outline-none text-cyan-400 flex-1 font-mono"
              placeholder="visitor@example.com"
            />
          </div>
        )
      case "message":
        return (
          <div className="flex items-center gap-2">
            <span className="text-cyan-400">$</span>
            <span className="text-gray-300">Tell me something</span>
            <input
              type="text"
              autoFocus
              value={inputs.message}
              onChange={(e) => setInputs({ ...inputs, message: e.target.value })}
              onKeyPress={handleKeyPress}
              className="bg-transparent border-b border-cyan-400 outline-none text-cyan-400 flex-1 font-mono"
              placeholder="Your message here..."
            />
          </div>
        )
      case "sending":
        return (
          <div className="flex items-center gap-2">
            <span className="text-cyan-400">$</span>
            <span className="text-gray-300 animate-pulse">Sending message...</span>
          </div>
        )
      case "success":
        return (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-cyan-400">$</span>
              <span className="text-green-400">Message sent successfully!</span>
            </div>
            <div className="text-gray-400 text-sm">
              Thank you for reaching out, {inputs.name}. I'll get back to you soon.
            </div>
            <div className="flex gap-4 mt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setState("name")
                  setInputs({ name: "", email: "", message: "" })
                }}
                className="px-4 py-2 rounded-lg border border-cyan-500/50 text-cyan-400 font-medium hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all"
              >
                Send Another
              </motion.button>
              <a
                href="mailto:alkesh24010@iiitd.ac.in"
                className="px-4 py-2 rounded-lg border border-purple-500/50 text-purple-400 font-medium hover:shadow-[0_0_15px_rgba(155,93,229,0.3)] transition-all"
              >
                Direct Email
              </a>
            </div>
          </div>
        )
    }
  }

  return (
    <section id="contact" className="relative py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-center"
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
            Get In Touch
          </span>
        </motion.h2>

        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl blur-2xl"></div>
          <div
            ref={terminalRef}
            className="relative bg-black border-2 border-cyan-500/50 rounded-xl p-8 font-mono text-sm overflow-y-auto max-h-96 bg-gradient-to-b from-cyan-500/5 to-purple-500/5 backdrop-blur-sm"
          >
            <div className="space-y-4">
              <div className="text-cyan-400">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-cyan-400">$</span>
                  <span className="text-gray-400">./contact.sh</span>
                </div>
              </div>

              <div className="text-gray-300 text-xs space-y-1">
                <div>{`> Initializing contact form...`}</div>
                <div className="text-cyan-400">{`> Ready to receive your message`}</div>
              </div>

              <div className="text-cyan-400 text-xs mb-4">{`-----------------------------------`}</div>

              {inputs.name && (
                <div className="text-gray-300">
                  <span className="text-cyan-400">Name:</span> {inputs.name}
                </div>
              )}
              {inputs.email && (
                <div className="text-gray-300">
                  <span className="text-cyan-400">Email:</span> {inputs.email}
                </div>
              )}
              {inputs.message && (
                <div className="text-gray-300">
                  <span className="text-cyan-400">Message:</span> {inputs.message}
                </div>
              )}

              <div className="mt-6">{renderPrompt()}</div>
            </div>
          </div>
        </motion.div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-6">Or reach out directly:</p>
          <div className="flex justify-center gap-6 flex-wrap">
            <a
              href="mailto:alkesh24010@iiitd.ac.in"
              className="px-6 py-3 rounded-lg border border-cyan-500/50 text-cyan-400 font-medium hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all inline-flex items-center gap-2"
            >
              Email
            </a>
            <a
              href="https://github.com/Alkesh2410"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-purple-500/50 text-purple-400 font-medium hover:shadow-[0_0_15px_rgba(155,93,229,0.3)] transition-all"
            >
              GitHub
            </a>
            <a
              href="#"
              className="px-6 py-3 rounded-lg border border-pink-500/50 text-pink-400 font-medium hover:shadow-[0_0_15px_rgba(255,0,255,0.3)] transition-all"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
