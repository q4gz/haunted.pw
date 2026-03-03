export default function VolumeControl({ volume, onVolumeChange }) {
  const sliderBackground = `linear-gradient(to right, var(--icon-color) 0%, var(--icon-color) ${volume * 100}%, var(--progress-track) ${volume * 100}%)`
  const iconChar = volume === 0 ? '&#xF6A9;' : '&#xF6A8;'

  return (
    <div
      style={{
        position: 'fixed',
        top: '16px',
        left: '16px',
        zIndex: 50,
        transformOrigin: 'left top',
      }}
    >
      <div className="group">
        <div className="volume-box">
          <button className="volume-button">
            <i className="fa-jelly-fill" dangerouslySetInnerHTML={{ __html: iconChar }} />
          </button>
          <div className="slider-wrapper">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="volume-slider"
              style={{ background: sliderBackground }}
            />
          </div>
        </div>
      </div>
      <style jsx>{`
        .group {}
        .volume-box {
          backdrop-filter: blur(120px);
          -webkit-backdrop-filter: blur(120px);
          border-radius: 16px;
          overflow: hidden;
          transition: all 0.3s ease-in-out;
          display: flex;
          align-items: center;
          width: 56px;
          height: 56px;
          background: rgba(255, 255, 255, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.4);
          box-shadow: var(--box-shadow);
          position: relative;
          z-index: 1;
          transform-origin: left top;
        }
        .group:hover .volume-box {
          width: 170px;
        }
        .volume-button {
          width: 56px;
          height: 56px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          cursor: pointer;
          color: var(--icon-color);
          padding: 0;
          flex-shrink: 0;
          transition: transform 0.2s ease;
          position: relative;
          z-index: 1;
        }
        .group:hover .volume-button {
          transform: scale(1.1);
        }
        .fa-jelly-fill {
          font-family: 'fa-jelly-fill' !important;
          font-size: 24px;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .slider-wrapper {
          overflow: hidden;
          transition: width 0.3s ease-in-out, opacity 0.2s ease;
          width: 0;
          opacity: 0;
          white-space: nowrap;
          position: relative;
          z-index: 1;
        }
        .group:hover .slider-wrapper {
          width: 100px;
          opacity: 1;
          margin-left: 8px;
        }
        .volume-slider {
          width: 100px;
          height: 8px;
          -webkit-appearance: none;
          appearance: none;
          border-radius: 8px;
          outline: none;
          cursor: pointer;
          background: transparent;
        }
        .volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          background: var(--thumb-bg);
          border-radius: 50%;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.4);
          margin-top: -4px;
        }
        .volume-slider::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: var(--thumb-bg);
          border-radius: 50%;
          cursor: pointer;
          border: 1px solid rgba(255, 255, 255, 0.4);
        }
        .volume-slider::-webkit-slider-runnable-track {
          width: 100%;
          height: 8px;
          background: transparent;
          border-radius: 8px;
          border: none;
        }
        .volume-slider::-moz-range-track {
          width: 100%;
          height: 8px;
          background: transparent;
          border-radius: 8px;
          border: none;
        }
      `}</style>
    </div>
  )
}