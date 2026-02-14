import { useState } from 'react'
import './App.css'

function App() {
  const [showModal, setShowModal] = useState(false)
  const [hearts, setHearts] = useState([])

  // Crear corazones flotantes
  const createHearts = () => {
    const newHearts = Array.from({ length: 30 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      size: Math.random() * 20 + 20
    }))
    setHearts(newHearts)

    setTimeout(() => setHearts([]), 5000)
  }

  const handleAccept = () => {
    createHearts()
    setShowModal(true)
  }

  return (
    <div className="app-container">
      {/* Corazones flotantes */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            fontSize: `${heart.size}px`
          }}
        >
          💕
        </div>
      ))}

      {/* Angelitos decorativos */}
      <div className="cupid cupid-left">💘</div>
      <div className="cupid cupid-right">💘</div>

      <div className="invitation-card">
        {/* Corazones decorativos en esquinas */}
        <div className="corner-heart top-left">💕</div>
        <div className="corner-heart top-right">💕</div>
        <div className="corner-heart bottom-left">💕</div>
        <div className="corner-heart bottom-right">💕</div>

        {/* Título principal */}
        <h1 className="main-title">
          ¿Quieres ser<br />
          mi San Valentín?
          <span className="subtitle">Hoy y siempre...</span>
        </h1>

        {/* Contenedor de fotos */}
        <div className="photos-container">
          <div className="photo-frame">
            <img src="/nuestra-foto.jpeg" alt="Nuestra foto" />
          </div>

          <div className="heart-divider">💕</div>

          <div className="photo-placeholder cupid-photo">
            <span className="cupid-icon">💘</span>
          </div>
        </div>

        {/* Separador */}
        <div className="divider"></div>

        {/* Texto romántico */}
        <div className="romantic-text">
          En cada momento contigo, descubro razones nuevas para amar.
          <br />
          Tu sonrisa ilumina mis días, tu presencia calma mi corazón
          <br />
          y tu amor es el refugio donde quiero estar siempre.
        </div>

        {/* Botones */}
        <div className="buttons-container">
          <button
            className="accept-button primary"
            onClick={handleAccept}
          >
            Sí acepto
          </button>

          <button
            className="accept-button secondary"
            onClick={handleAccept}
          >
            Claro que sí
          </button>
        </div>
      </div>

      {/* Modal con la sorpresa */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Botón de cierre */}
            <button className="modal-close-btn" onClick={() => setShowModal(false)}>
              ✕
            </button>

            {/* Corazones decorativos en el modal */}
            <div className="modal-heart top-left">💕</div>
            <div className="modal-heart top-right">💕</div>
            <div className="modal-heart bottom-left">💕</div>
            <div className="modal-heart bottom-right">💕</div>

            <div className="modal-header">
              <div className="modal-big-heart">💝</div>
              <h2 className="modal-title">Eres el amor de todas mis vidas</h2>
              <p className="modal-subtitle">y te ganaste una hermosa sorpresa...</p>
            </div>

            <div className="modal-divider"></div>

            <div className="modal-body">
              <div className="surprise-item">
                <span className="surprise-icon">🌤️</span>
                <p className="surprise-text">
                  Te llevaré a ver el cielo, sentir la brisa y el viento. Vas a estar en lo más alto
                </p>
              </div>

              <div className="surprise-item">
                <span className="surprise-icon">🌙</span>
                <p className="surprise-text">
                  Luego, disfrutarás de la luna y de todo tipo de sabores
                </p>
              </div>

              <div className="modal-divider small"></div>

              <div className="modal-footer">
                <p className="pickup-time">Pasaré por ti a las 3:30PM. Vístete hermosa como siempre.</p>
                <p className="final-love-message">Te amo eternamente 💕</p>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default App
