import { useState, useEffect, useRef } from 'react'
import Head from 'next/head'
import Overlay from '../components/joseph/Overlay'
import ProfileBox from '../components/joseph/ProfileBox'
import VolumeControl from '../components/joseph/VolumeControl'
import MusicPlayer from '../components/joseph/MusicPlayer'

export default function JosephPage() {
  const [showOverlay, setShowOverlay] = useState(true)
  const [volume, setVolume] = useState(0.2)
  const audioRef = useRef(null)
  const tiltContainerRef = useRef(null)
  const maxAngle = 5

  useEffect(() => {
    document.title = 'josephtoasteph • bio page'
  })

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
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
    if (audioRef.current) audioRef.current.play().catch(() => {})
  }

  return (
    <>
      <Head>
        <title>josephtoasteph • bio page</title>
        <link rel="icon" href="/gold.png" />
      </Head>
      <style jsx global>{`
        @font-face {
          font-family: 'fa-jelly-fill';
          src: url('/fonts/fa-jelly-fill-regular-400.woff2') format('woff2');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }
        .fa-jelly-fill {
          font-family: 'fa-jelly-fill' !important;
          font-style: normal;
          font-weight: normal;
          font-variant: normal;
          text-transform: none;
          line-height: 1;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        :root {
          --glass-bg: rgba(255, 255, 255, 0.3);
          --glass-border: rgba(255, 255, 255, 0.4);
          --text-primary: rgba(0, 0, 0, 0.9);
          --text-secondary: rgba(0, 0, 0, 0.8);
          --icon-color: rgba(0, 0, 0, 0.8);
          --icon-hover-bg: rgba(0, 0, 0, 0.1);
          --progress-track: rgba(0, 0, 0, 0.1);
          --progress-fill: rgba(0, 0, 0, 0.8);
          --thumb-bg: black;
          --box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          --overlay-bg: rgba(255, 255, 255, 0.8);
          --overlay-text: #000000;
          --name-gradient: linear-gradient(135deg, #ec8e9e, #50435d);
        }
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          cursor: url('/orb.png') 16 16, auto;
        }
        body {
          background: url('/sunset.png') no-repeat center center fixed !important;
          background-size: cover !important;
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
          color: var(--text-primary);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
      `}</style>

      <audio ref={audioRef} loop preload="auto">
        <source src="/bandit.mp3" type="audio/mpeg" />
      </audio>
      <Overlay show={showOverlay} onEnter={handleEnter} />
      {!showOverlay && <VolumeControl volume={volume} onVolumeChange={setVolume} />}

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
        {!showOverlay && <MusicPlayer audioRef={audioRef} title="Bandit - Don Toliver" />}
      </div>
    </>
  )
}