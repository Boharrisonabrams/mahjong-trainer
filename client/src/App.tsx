import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [healthStatus, setHealthStatus] = useState<string>('Checking...')

  useEffect(() => {
    // Test connection to backend API
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setHealthStatus(`${data.status} - ${data.message}`)
      })
      .catch(() => {
        setHealthStatus('Backend connection failed')
      })
  }, [])

  return (
    <div className="App">
      <header className="App-header">
        <h1>🀄 Mahjong Trainer</h1>
        <p>Learn and practice different variants of Mahjong</p>
        
        <div className="status-section">
          <h3>System Status</h3>
          <p>Backend: <span className="status">{healthStatus}</span></p>
        </div>

        <div className="features-section">
          <h3>Planned Features</h3>
          <ul>
            <li>🎯 American Mahjong (Primary Focus)</li>
            <li>🎌 Japanese Riichi Mahjong</li>
            <li>🏮 Chinese Classical Mahjong</li>
            <li>🤖 AI Opponents with Training</li>
            <li>👥 Multiplayer Functionality</li>
            <li>📚 Interactive Tutorials</li>
            <li>📊 Progress Tracking</li>
            <li>🏆 Statistics & Leaderboards</li>
          </ul>
        </div>

        <div className="dev-section">
          <h3>Development Progress</h3>
          <p>✅ Project scaffolding complete</p>
          <p>🔄 Building core game engine...</p>
        </div>
      </header>
    </div>
  )
}

export default App
