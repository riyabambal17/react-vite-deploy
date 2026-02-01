import { useState } from 'react'
import './App.css'

function App() {
  const [accepted, setAccepted] = useState(false)
  const [noPosition, setNoPosition] = useState({ top: 0, left: 0 })

  const handleNoClick = () => {
    const newTop = Math.random() * 200 - 100
    const newLeft = Math.random() * 200 - 100
    setNoPosition({ top: newTop, left: newLeft })
  }

  const handleYesClick = () => {
    setAccepted(true)
  }

  return (
    <div className="app">
      <div className="content">
        <div className="title-section">
          <h1>PANUU</h1>
          <h2>Will you be my Valentine?</h2>
        </div>
        {!accepted ? (
          <div className="buttons-section">
            <div className="buttons">
              <button className="yes-button" onClick={handleYesClick}>
                Yes!
              </button>
              <button
                className="no-button"
                onClick={handleNoClick}
                style={{
                  position: 'relative',
                  top: `${noPosition.top}px`,
                  left: `${noPosition.left}px`,
                }}
              >
                No
              </button>
            </div>
            <p className="hint">Dare you press NO!</p>
          </div>
        ) : (
          <div className="accepted-section">
            <div className="celebration">
              <h2>YAY!</h2>
              <p className="message">No wasn't an option anyway!</p>
              <div className="love-message">
                <p>Keep your surprise ready for me!</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
