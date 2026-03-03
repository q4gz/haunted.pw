import { useState, useEffect, useRef } from 'react'

export default function MusicPlayer({ audioRef, title }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const progressRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => setDuration(audio.duration)
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleEnd = () => setIsPlaying(false)

    if (audio.readyState >= 1) setDuration(audio.duration)
    setIsPlaying(!audio.paused)

    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('play', handlePlay)
    audio.addEventListener('pause', handlePause)
    audio.addEventListener('ended', handleEnd)

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('play', handlePlay)
      audio.removeEventListener('pause', handlePause)
      audio.removeEventListener('ended', handleEnd)
    }
  }, [audioRef])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) audio.pause()
    else audio.play()
  }

  const skipForward = () => {
    const audio = audioRef.current
    if (audio) audio.currentTime = Math.min(audio.currentTime + 10, duration)
  }

  const skipBackward = () => {
    const audio = audioRef.current
    if (audio) audio.currentTime = Math.max(audio.currentTime - 10, 0)
  }

  const handleProgressClick = (e) => {
    const rect = progressRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const width = rect.width
    const newTime = (clickX / width) * duration
    audioRef.current.currentTime = newTime
  }

  const handleProgressChange = (e) => {
    audioRef.current.currentTime = parseFloat(e.target.value)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const progressPercent = duration ? (currentTime / duration) * 100 : 0

  return (
    <div className="player-container">
      <div className="player-content">
        <div className="player-left">
          <img
            src="/bandit.png"
            alt="album art"
            className={`album-art ${isPlaying ? 'spinning' : ''}`}
          />
          <div className="song-info">
            <div className="song-title">{title}</div>
            <div className="progress-area">
              <span className="time">{formatTime(currentTime)}</span>
              <div
                className="progress-bar"
                ref={progressRef}
                onClick={handleProgressClick}
              >
                <input
                  type="range"
                  min="0"
                  max={duration || 0}
                  step="0.1"
                  value={currentTime}
                  onChange={handleProgressChange}
                  className="progress-slider"
                  style={{
                    background: `linear-gradient(to right, var(--progress-fill) ${progressPercent}%, var(--progress-track) ${progressPercent}%)`,
                  }}
                />
              </div>
              <span className="time">{formatTime(duration)}</span>
            </div>
          </div>
        </div>
        <div className="player-controls">
          <button onClick={skipBackward} className="control-btn">
            <i className="fa-jelly-fill">&#xF048;</i>
          </button>
          <button onClick={togglePlay} className="play-btn">
            {isPlaying ? (
              <i className="fa-jelly-fill">&#xF04C;</i>
            ) : (
              <i className="fa-jelly-fill">&#xF04B;</i>
            )}
          </button>
          <button onClick={skipForward} className="control-btn">
            <i className="fa-jelly-fill">&#xF051;</i>
          </button>
        </div>
      </div>
      <style jsx>{`
        .player-container {
          width: 100%;
          max-width: 620px;
          margin-top: 30px;
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(120px);
          -webkit-backdrop-filter: blur(120px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 27px;
          padding: 14px 20px;
          box-shadow: var(--box-shadow);
          position: relative;
        }
        .player-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          position: relative;
          z-index: 1;
        }
        .player-left {
          display: flex;
          align-items: center;
          gap: 16px;
          flex: 1;
          min-width: 0;
        }
        .album-art {
          width: 44px;
          height: 44px;
          border-radius: 27px;
          object-fit: cover;
          border: 2px solid rgba(255, 255, 255, 0.4);
          flex-shrink: 0;
          transition: transform 0.2s ease;
        }
        .album-art.spinning {
          animation: spin 4s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .song-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
          flex: 1;
        }
        .song-title {
          color: var(--text-primary);
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .progress-area {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
        }
        .time {
          color: var(--text-secondary);
          font-family: monospace;
          font-size: 0.75rem;
          min-width: 35px;
        }
        .progress-bar {
          flex: 1;
          height: 4px;
          position: relative;
          cursor: pointer;
        }
        .progress-slider {
          width: 100%;
          height: 4px;
          -webkit-appearance: none;
          appearance: none;
          border-radius: 4px;
          outline: none;
          background: transparent;
          position: absolute;
          top: 0;
          left: 0;
        }
        .progress-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 12px;
          background: var(--thumb-bg);
          border-radius: 50%;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.4);
          margin-top: -4px;
          opacity: 0;
        }
        .progress-slider:hover::-webkit-slider-thumb {
          opacity: 1;
        }
        .progress-slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          background: var(--thumb-bg);
          border-radius: 50%;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.4);
          opacity: 0;
        }
        .progress-slider:hover::-moz-range-thumb {
          opacity: 1;
        }
        .progress-slider::-webkit-slider-runnable-track {
          width: 100%;
          height: 4px;
          background: transparent;
          border-radius: 4px;
          border: none;
        }
        .progress-slider::-moz-range-track {
          width: 100%;
          height: 4px;
          background: transparent;
          border-radius: 4px;
          border: none;
        }
        .player-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
          margin-left: 16px;
        }
        .control-btn {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          color: var(--icon-color);
          transition: all 0.2s ease;
        }
        .control-btn:hover {
          background: var(--icon-hover-bg);
          color: var(--text-primary);
          transform: scale(1.1);
        }
        .play-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          color: var(--icon-color);
          transition: all 0.2s ease;
        }
        .play-btn:hover {
          background: var(--icon-hover-bg);
          color: var(--text-primary);
          transform: scale(1.1);
        }
        .fa-jelly-fill {
          font-family: 'fa-jelly-fill' !important;
          font-size: 22px;
          line-height: 1;
        }
        .play-btn .fa-jelly-fill {
          font-size: 24px;
        }
      `}</style>
    </div>
  )
}