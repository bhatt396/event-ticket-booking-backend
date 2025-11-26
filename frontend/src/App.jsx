import { useState, useEffect } from 'react'
import './App.css'
import EventList from './components/EventList'
import UserAuth from './components/UserAuth'
import FeatureFlags from './components/FeatureFlags'

function App() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('events')

  useEffect(() => {
    // Check if user is logged in (from localStorage or session)
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('user')
    setActiveTab('events')
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>🎫 Event Booking System</h1>
          <div className="user-info">
            {user ? (
              <>
                <span>Welcome, {user.name || user.email}</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </>
            ) : (
              <span>Please log in to book events</span>
            )}
          </div>
        </div>
      </header>

      <nav className="app-nav">
        <button 
          className={`nav-btn ${activeTab === 'events' ? 'active' : ''}`}
          onClick={() => setActiveTab('events')}
        >
          Browse Events
        </button>
        {!user && (
          <button 
            className={`nav-btn ${activeTab === 'auth' ? 'active' : ''}`}
            onClick={() => setActiveTab('auth')}
          >
            Login / Register
          </button>
        )}
        <button 
          className={`nav-btn ${activeTab === 'flags' ? 'active' : ''}`}
          onClick={() => setActiveTab('flags')}
        >
          Feature Flags
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'events' && <EventList user={user} />}
        {activeTab === 'auth' && !user && <UserAuth setUser={setUser} setActiveTab={setActiveTab} />}
        {activeTab === 'flags' && <FeatureFlags />}
      </main>

      <footer className="app-footer">
        <p>&copy; 2025 Event Booking System. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App

