import Head from 'next/head'
import { useState, useEffect, useRef } from 'react'
import Overlay from '../components/Overlay'
import ProfileBox from '../components/ProfileBox'
import VolumeControl from '../components/VolumeControl'
import MusicPlayer from '../components/MusicPlayer'
import SnowParticles from '../components/SnowParticles'
import ThemeToggle from '../components/ThemeToggle'

export default function Home() {
  const [showOverlay, setShowOverlay] = useState(true)
  const [volume, setVolume] = useState(0.2)
  const audioRef = useRef(null)
  const tiltContainerRef = useRef(null)
  const maxAngle = 5

  useEffect(() => {
    const titles = ['@', '@G', '@Gr', '@Gre', '@Gree', '@Greed', '@Gree', '@Gre', '@Gr', '@G', '@']
    let index = 0
    let direction = 1
    const interval = setInterval(() => {
      document.title = titles[index]
      index += direction
      if (index >= titles.length - 1) direction = -1
      else if (index <= 0) direction = 1
    }, 300)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  useEffect(() => {
    const container = tiltContainerRef.current
    if (!container || showOverlay) return
    const updateTransform = (e) => {
      const rect = container.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const percentX = (e.clientX - centerX) / (rect.width / 2)
      const percentY = (e.clientY - centerY) / (rect.height / 2)
      const rotY = percentX * maxAngle
      const rotX = -percentY * maxAngle
      container.style.transition = 'transform 0.1s ease-out'
      container.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`
    }
    const resetTransform = () => {
      container.style.transition = 'transform 0.4s ease-out'
      container.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`
    }
    container.addEventListener('mousemove', updateTransform)
    container.addEventListener('mouseleave', resetTransform)
    return () => {
      container.removeEventListener('mousemove', updateTransform)
      container.removeEventListener('mouseleave', resetTransform)
    }
  }, [showOverlay])

  const handleEnter = () => {
    setShowOverlay(false)
    if (audioRef.current) {
      audioRef.current.play().catch(() => {})
    }
  }

  return (
    <>
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content="Haunted - Bio Page" />
        <meta property="og:description" content="Created By Greed" />
        <meta property="og:image" content="https://cdn.discordapp.com/attachments/1478058925151486003/1478227683648340061/3E9XLC4.png?ex=69a7a24f&is=69a650cf&hm=38ab59b591ab873f27a41f36029c7c85c25695780521eb0c82cf542852b0a225&" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Haunted - Bio Page" />
        <meta name="twitter:description" content="Created By Greed" />
        <meta name="twitter:image" content="https://cdn.discordapp.com/attachments/1478058925151486003/1478227683648340061/3E9XLC4.png?ex=69a7a24f&is=69a650cf&hm=38ab59b591ab873f27a41f36029c7c85c25695780521eb0c82cf542852b0a225&" />
      </Head>
      <SnowParticles />
      <audio ref={audioRef} loop preload="auto">
        <source src="/kwik.mp3" type="audio/mpeg" />
      </audio>
      <Overlay show={showOverlay} onEnter={handleEnter} />
      {!showOverlay && <VolumeControl volume={volume} onVolumeChange={setVolume} />}
      {!showOverlay && <ThemeToggle />}
      <div
        ref={tiltContainerRef}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
          willChange: 'transform',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <ProfileBox />
        {!showOverlay && <MusicPlayer audioRef={audioRef} title="Kwik Trip - Lightris X Sero" />}
      </div>
    </>
  )
}