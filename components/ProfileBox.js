import { useState, useEffect } from 'react'
import SocialIcons from './SocialIcons'

export default function ProfileBox() {
  const [displayNamePart, setDisplayNamePart] = useState('h')
  const nameParts = ['','G', 'Gr', 'Gre', 'Gree', 'Greed', 'Gree', 'Gre', 'Gr', 'G', '']
  const [viewCount, setViewCount] = useState(null)
  const [isDarkMode, setIsDarkMode] = useState(false)

  const quotes = [
    { text: "Everything we hear is an opinion, not a fact. Everything we see is a perspective, not the truth.", attribution: "Marcus Aurelius" },
    { text: "Very little is needed to make a happy life; it is all within yourself in your way of thinking.", attribution: "Marcus Aurelius" },
    { text: "Do every act of your life as though it were the very last act of your life.", attribution: "Marcus Aurelius" },
    { text: "The happiness of your life depends upon the quality of your thoughts.", attribution: "Marcus Aurelius" },
    { text: "A person's worth is measured by the worth of what he values.", attribution: "Marcus Aurelius" },
    { text: "How ridiculous and how strange to be surprised at anything which happens in life.", attribution: "Marcus Aurelius" }
  ]

  const [currentQuote, setCurrentQuote] = useState(quotes[0])

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length)
    setCurrentQuote(quotes[randomIndex])
  }, [])

  useEffect(() => {
    setIsDarkMode(document.body.classList.contains('dark-mode'))
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains('dark-mode'))
    })
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let index = 0
    let direction = 1
    const interval = setInterval(() => {
      setDisplayNamePart(nameParts[index])
      index += direction
      if (index >= nameParts.length - 1) direction = -1
      else if (index <= 0) direction = 1
    }, 300)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    fetch('/api/counter')
      .then(res => res.json())
      .then(data => setViewCount(data.count))
      .catch(() => setViewCount(0))
  }, [])

  return (
    <div className="profile-box">
      <div className="profile-pic-wrapper">
        <img className="profile-pic" src="/grey.png" alt="Profile" />
        <img
          src={isDarkMode ? "/rose_black.png" : "/rose_white.png"}
          alt=""
          className="profile-pic-decoration"
          aria-hidden="true"
        />
      </div>

      <div className="particles-container">
        <div className="profile-name">@{displayNamePart}</div>
        <div className="particles" aria-hidden="true"></div>
      </div>

      <div className="about">Web Dev · Canadian</div>

      <div className="bio">
        “{currentQuote.text}”
        <span className="attribution">— {currentQuote.attribution}</span>
        <SocialIcons />
      </div>

      <div className="bottom-left-info">
        <div className="info-item">
          <i className="fa-jelly-fill info-icon">&#xF06E;</i>
          <span className="info-text">{viewCount !== null ? viewCount.toLocaleString() : '—'}</span>
        </div>
        <span className="separator">|</span>
        <div className="info-item">
          <i className="fa-jelly-fill info-icon">&#xF3C5;</i>
          <span className="info-text">Canada</span>
        </div>
      </div>

      <style jsx>{`
        .profile-box {
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--glass-border);
          border-radius: 50px;
          padding: 40px 60px 50px 60px;
          box-shadow: var(--box-shadow);
          text-align: center;
          max-width: 620px;
          width: 100%;
          position: relative;
          overflow: hidden;
        }

        .profile-pic-wrapper {
          position: relative;
          display: inline-block;
          margin: 0 auto 20px auto;
          width: 150px;
          height: 150px;
        }

        .profile-pic {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid var(--glass-border);
          display: block;
          position: relative;
          z-index: 1;
        }

        .profile-pic-decoration {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 160px;
          height: 160px;
          object-fit: contain;
          z-index: 2;
          pointer-events: none;
        }

        .particles-container {
          position: relative;
          margin-bottom: 8px;
        }

        .profile-name {
          color: transparent;
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
          font-size: 1.5rem;
          font-weight: 400;
          letter-spacing: 1px;
          background: linear-gradient(135deg, #e0e0e0, #1a1a1a);
          -webkit-background-clip: text;
          background-clip: text;
          position: relative;
          z-index: 2;
          text-shadow: 0 0 8px rgba(255, 255, 255, 0.5), 0 0 16px rgba(255, 255, 255, 0.3);
        }

        .particles {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200px;
          height: 60px;
          background-image: url('/sparkle.gif');
          background-size: contain;
          background-repeat: no-repeat;
          background-position: center;
          opacity: 0.6;
          pointer-events: none;
          z-index: 1;
        }

        .about {
          color: var(--text-primary);
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
          font-size: 1rem;
          font-weight: 300;
          letter-spacing: 0.5px;
          display: inline-block;
          padding: 0 10px;
          border-top: 1px solid var(--glass-border);
          padding-top: 12px;
          margin-top: 10px;
          position: relative;
          z-index: 2;
        }

        .bio {
          color: var(--text-secondary);
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, serif;
          font-size: 1.1rem;
          font-style: italic;
          font-weight: 300;
          line-height: 1.6;
          max-width: 500px;
          margin: 30px auto 0 auto;
          text-align: center;
          position: relative;
          z-index: 2;
        }

        .attribution {
          display: block;
          margin-top: 12px;
          font-size: 0.9rem;
          opacity: 0.8;
          font-style: normal;
          letter-spacing: 0.5px;
          color: var(--text-secondary);
        }

        .bottom-left-info {
          position: absolute;
          bottom: 20px;
          left: 25px;
          display: flex;
          align-items: center;
          gap: 12px;
          z-index: 2;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 6px;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }

        .info-icon {
          font-size: 16px;
          color: var(--icon-color);
        }

        .info-text {
          font-weight: 500;
          font-family: monospace;
        }

        .separator {
          color: var(--text-secondary);
          opacity: 0.6;
          font-size: 1rem;
          line-height: 1;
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
      `}</style>
    </div>
  )
}