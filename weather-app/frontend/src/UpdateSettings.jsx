import { useState, useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import './App.css'

const Icons = {
  settings: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  thermometer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
    </svg>
  ),
  bell: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  zap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  save: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
      <polyline points="17 21 17 13 7 13 7 21"/>
      <polyline points="7 3 7 8 15 8"/>
    </svg>
  )
}

const THRESHOLD_KEY = 'weather_threshold'
const DEFAULT_THRESHOLD = 32

function getInitialThreshold() {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem(THRESHOLD_KEY)
    return saved ? parseFloat(saved) : DEFAULT_THRESHOLD
  }
  return DEFAULT_THRESHOLD
}

function UpdateSettings() {
  const location = useLocation()
  const navigate = useNavigate()
  const isOpen = location.pathname === '/update'
  
  const initialThreshold = getInitialThreshold()
  const [threshold, setThreshold] = useState(initialThreshold)
  const [inputValue, setInputValue] = useState(initialThreshold.toString())
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = useCallback(() => {
    const value = parseFloat(inputValue)
    if (isNaN(value)) {
      toast.error('Please enter a valid number')
      return
    }
    if (value < -50 || value > 100) {
      toast.error('Temperature must be between -50° C and 100° C')
      return
    }
    
    setIsSaving(true)
    localStorage.setItem(THRESHOLD_KEY, value.toString())
    setThreshold(value)
    
    setTimeout(() => {
      setIsSaving(false)
      toast.success(`Alert threshold set to ${value}° C`, {
        icon: Icons.check,
        style: {
          background: 'rgba(30, 30, 50, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(16, 185, 129, 0.4)',
          color: '#34d399',
        }
      })
      navigate('/')
    }, 300)
  }, [inputValue, navigate])

  const handleClose = useCallback(() => {
    navigate('/')
  }, [navigate])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') {
      handleSave()
    }
    if (e.key === 'Escape') {
      handleClose()
    }
  }, [handleSave, handleClose])

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <div className="modal-icon">{Icons.settings}</div>
            <div>
              <h2>Alert Settings</h2>
              <p>Configure temperature alert thresholds</p>
            </div>
          </div>
          <button className="modal-close" onClick={handleClose}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="setting-group">
            <label className="setting-label">
              <span className="setting-icon">{Icons.thermometer}</span>
              Temperature Alert Threshold
            </label>
            <div className="input-wrapper">
              <input
                type="number"
                className="setting-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                min="-50"
                max="100"
                step="0.5"
                autoFocus
              />
              <span className="input-suffix">° C</span>
            </div>
            <p className="setting-description">
              Alert will trigger when temperature reaches or exceeds this value
            </p>
          </div>

          <div className="info-cards">
            <div className="info-card">
              <div className="info-card-icon">{Icons.zap}</div>
              <div className="info-card-content">
                <h4>How it works</h4>
                <p>When temperature hits {threshold}° C or higher, you'll see an instant alert notification.</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-card-icon">{Icons.bell}</div>
              <div className="info-card-content">
                <h4>Real-time Alerts</h4>
                <p>Notifications appear instantly via WebSocket connection.</p>
              </div>
            </div>
          </div>

          <div className="preset-buttons">
            <span className="preset-label">Quick presets:</span>
            <button className="preset-btn" onClick={() => setInputValue('25')}>25° C</button>
            <button className="preset-btn" onClick={() => setInputValue('30')}>30° C</button>
            <button className="preset-btn active" onClick={() => setInputValue('32')}>32° C</button>
            <button className="preset-btn" onClick={() => setInputValue('35')}>35° C</button>
            <button className="preset-btn" onClick={() => setInputValue('40')}>40° C</button>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={handleClose}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleSave} disabled={isSaving}>
            <span className="btn-icon">{Icons.save}</span>
            {isSaving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default UpdateSettings
