import { useState } from 'react'
import { io } from 'socket.io-client'
import Game from './Game'

const socket = io('http://localhost:3001')

function App() {
  const [name, setName] = useState('')
  const [entered, setEntered] = useState(false)

  const handleEnter = () => {
    if (name.trim() === '') return
    setEntered(true)
  }

  if (!entered) {
    return (
      <div style={{
        width: '100vw',
        height: '100vh',
        background: '#1a1a2e',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontFamily: 'sans-serif'
      }}>
        <h1 style={{ fontSize: 42, marginBottom: 8 }}>🌌 Virtual Cosmos</h1>
        <p style={{ color: '#aaa', marginBottom: 40, fontSize: 16 }}>
          Move close to others to start chatting
        </p>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleEnter()}
          placeholder="Enter your name..."
          style={{
            padding: '12px 20px',
            borderRadius: 10,
            border: '2px solid #00ff88',
            background: '#0f0f1a',
            color: 'white',
            fontSize: 16,
            width: 280,
            marginBottom: 16,
            outline: 'none'
          }}
        />
        <button
          onClick={handleEnter}
          style={{
            padding: '12px 40px',
            borderRadius: 10,
            border: 'none',
            background: '#00ff88',
            color: '#0f0f1a',
            fontSize: 16,
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Enter Cosmos ✨
        </button>
      </div>
    )
  }

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <Game socket={socket} playerName={name} />
    </div>
  )
}

export default App