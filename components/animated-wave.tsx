"use client"

import { useEffect, useRef } from "react"

export function AnimatedWave() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = 100

    let time = 0
    const waves = [
      { amplitude: 10, wavelength: 100, speed: 0.02, color: "#00FFFF" },
      { amplitude: 8, wavelength: 120, speed: 0.015, color: "#FF00FF" },
      { amplitude: 6, wavelength: 140, speed: 0.01, color: "#08F7FE" },
    ]

    const animate = () => {
      ctx.fillStyle = "rgba(10, 10, 10, 1)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      waves.forEach((wave, index) => {
        ctx.strokeStyle = wave.color
        ctx.lineWidth = 2
        ctx.globalAlpha = 0.5 - index * 0.1
        ctx.beginPath()

        for (let x = 0; x < canvas.width; x += 5) {
          const y = 50 + Math.sin((x + time) / wave.wavelength) * wave.amplitude
          if (x === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.stroke()
      })

      time += 5
      ctx.globalAlpha = 1
      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return <canvas ref={canvasRef} className="w-full" />
}
