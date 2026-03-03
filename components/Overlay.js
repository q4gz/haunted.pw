export default function Overlay({ show, onEnter }) {
  return (
    <div
      className={`overlay ${show ? '' : 'hidden'}`}
      onClick={onEnter}
    >
      enter...
      <style jsx>{`
        .overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: var(--overlay-bg);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          cursor: pointer;
          transition: opacity 0.5s ease;
          color: var(--overlay-text);
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
          font-size: 2rem;
          letter-spacing: 4px;
          opacity: 0.9;
          text-transform: lowercase;
        }
        .overlay.hidden {
          opacity: 0;
          pointer-events: none;
        }
      `}</style>
    </div>
  )
}