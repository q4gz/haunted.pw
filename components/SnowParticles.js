import { useEffect, useRef } from 'react'

export default function SnowParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let width = window.innerWidth
    let height = window.innerHeight
    let particles = []

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }
    window.addEventListener('resize', resize)
    resize()

    const createParticles = () => {
      for (let i = 0; i < 150; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 16 + 12, 
          speed: Math.random() * 0.8 + 0.3,
          opacity: Math.random() * 0.7 + 0.3,
        })
      }
    }
    createParticles()

    const animate = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.shadowColor = 'rgba(255, 255, 255, 0.8)'
      ctx.shadowBlur = 12
      ctx.font = 'bold 16px system-ui, -apple-system, Arial, sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      for (let p of particles) {
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`
        ctx.font = `bold ${p.size}px system-ui, -apple-system, Arial, sans-serif`
        ctx.fillText('*', p.x, p.y)
        p.y += p.speed
        if (p.y > height) {
          p.y = 0
          p.x = Math.random() * width
        }
      }
      requestAnimationFrame(animate)
    }
    animate()

    return () => window.removeEventListener('resize', resize)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}