import { useState, useEffect } from 'react'

export default function ProfileBox() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [viewCount, setViewCount] = useState(null)

  useEffect(() => {
    setIsDarkMode(document.body.classList.contains('dark-mode'))
    const observer = new MutationObserver(() => {
      setIsDarkMode(document.body.classList.contains('dark-mode'))
    })
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    fetch('/api/joseph')
      .then(res => res.json())
      .then(data => setViewCount(data.count))
      .catch(() => setViewCount(0))
  }, [])

  return (
    <div className="profile-box">
      <div className="profile-pic-wrapper">
        <img className="profile-pic" src="/joseph.png" alt="Profile" />
        <img
          src={isDarkMode ? "/cat.png" : "/cat.png"}
          alt=""
          className="profile-pic-decoration"
          aria-hidden="true"
        />
      </div>

      <div className="profile-name">Joseph</div>
      <div className="about">Silly · American</div>

      <div className="bio">
        “Attachment leads to jealousy. The shadow of greed, that is”
        <span className="attribution">— Yoda</span>
      </div>

      <div className="social-icons">
        <svg
          className="discord-icon"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          onClick={() => window.open('https://discord.com/users/1384972116348244109', '_blank')}
        >
          <path d="M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612" />
        </svg>
      </div>

      <div className="bottom-left-info">
        <div className="info-item">
          <i className="fa-jelly-fill info-icon">&#xF06E;</i>
          <span className="info-text">{viewCount !== null ? viewCount.toLocaleString() : '—'}</span>
        </div>
        <span className="separator">|</span>
        <div className="info-item">
          <i className="fa-jelly-fill info-icon">&#xF3C5;</i>
          <span className="info-text">United States</span>
        </div>
      </div>

      <style jsx>{`
        .profile-box {
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(120px);
          -webkit-backdrop-filter: blur(120px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 50px;
          padding: 40px 60px 50px 60px;
          box-shadow: var(--box-shadow);
          text-align: center;
          max-width: 620px;
          width: 100%;
          position: relative;
          overflow: hidden;
        }
        .profile-box::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: ripple 8s infinite linear;
          pointer-events: none;
          z-index: 0;
        }
        @keyframes ripple {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .profile-pic-wrapper {
          position: relative;
          display: inline-block;
          margin: 0 auto 20px auto;
          width: 150px;
          height: 150px;
          z-index: 1;
        }

        .profile-pic {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid rgba(255, 255, 255, 0.4);
          display: block;
          position: relative;
          z-index: 1;
        }

        .profile-pic-decoration {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 180px;
          height: 180px;
          object-fit: contain;
          z-index: 2;
          pointer-events: none;
        }

        .profile-name {
          color: transparent;
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
          font-size: 1.5rem;
          font-weight: 400;
          letter-spacing: 1px;
          margin-bottom: 8px;
          background: var(--name-gradient);
          -webkit-background-clip: text;
          background-clip: text;
          position: relative;
          z-index: 2;
          text-shadow: 0 0 12px rgba(255, 255, 255, 0.8), 0 0 24px rgba(255, 255, 255, 0.5);
        }

        .about {
          color: var(--text-primary);
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
          font-size: 1rem;
          font-weight: 300;
          letter-spacing: 0.5px;
          display: inline-block;
          padding: 0 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.4);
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

        .social-icons {
          display: flex;
          justify-content: center;
          margin-top: 20px;
          position: relative;
          z-index: 2;
        }

        .discord-icon {
          width: 32px;
          height: 32px;
          fill: var(--icon-color);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .discord-icon:hover {
          transform: scale(1.15);
          filter: drop-shadow(0 0 8px var(--icon-color));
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
      `}</style>
    </div>
  )
}