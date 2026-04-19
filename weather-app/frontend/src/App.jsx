import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast'
import WeatherChart from './WeatherChart'
import './App.css'

const Icons = {
  sun: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="5"/>
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
    </svg>
  ),
  droplet: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
    </svg>
  ),
  mapPin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  activity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  thermometer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
    </svg>
  ),
  wind: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
    </svg>
  ),
  zap: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>
  ),
  wifi: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
      <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
      <line x1="12" y1="20" x2="12.01" y2="20"/>
    </svg>
  ),
  radio: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="2"/>
      <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/>
    </svg>
  ),
  alertTriangle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  settings: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  bell: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  ),
  fire: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
    </svg>
  )
}

const THRESHOLD_KEY = 'weather_threshold'
const DEFAULT_THRESHOLD = 32

const showThresholdAlert = (temperature, threshold) => {
  toast.custom(
    (t) => (
      <div className={`threshold-alert ${t.visible ? 'threshold-alert-enter' : 'threshold-alert-exit'}`}>
        <div className="threshold-alert-icon">
          {Icons.fire}
        </div>
        <div className="threshold-alert-content">
          <div className="threshold-alert-title">High Temperature Alert</div>
          <div className="threshold-alert-message">
            Current: <strong>{temperature.toFixed(1)}° C</strong> exceeded threshold of <strong>{threshold}° C</strong>
          </div>
        </div>
        <div className="threshold-alert-badge">
          <span className="badge-icon">{Icons.bell}</span>
          LIVE
        </div>
      </div>
    ),
    { duration: 6000, position: 'top-center' }
  )
}

function App() {
  const navigate = useNavigate()
  const [weatherData, setWeatherData] = useState(null)
  const [history, setHistory] = useState([])
  const [connected, setConnected] = useState(false)
  const [threshold, setThreshold] = useState(() => {
    const saved = localStorage.getItem(THRESHOLD_KEY)
    return saved ? parseFloat(saved) : DEFAULT_THRESHOLD
  })
  const prevTempRef = useRef(null)
  const hasInitialized = useRef(false)
  const alertedRef = useRef(new Set())

  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem(THRESHOLD_KEY)
      setThreshold(saved ? parseFloat(saved) : DEFAULT_THRESHOLD)
    }
    
    window.addEventListener('storage', handleStorageChange)
    const interval = setInterval(handleStorageChange, 1000)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])

  useEffect(() => {
    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:'
    const wsUrl = `${wsProtocol}//${window.location.hostname}:3001`
    const ws = new WebSocket(wsUrl)

    ws.onopen = () => {
      console.log('Connected to WebSocket')
      setConnected(true)
      toast.custom(
        (t) => (
          <div className={`connection-toast ${t.visible ? 'toast-enter' : 'toast-exit'}`}>
            <div className="connection-toast-icon connected">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
                <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
                <line x1="12" y1="20" x2="12.01" y2="20"/>
              </svg>
            </div>
            <div className="connection-toast-content">
              <div className="connection-toast-title">Connected</div>
              <div className="connection-toast-message">Receiving live weather data</div>
            </div>
            <div className="connection-toast-status connected">
              <span className="pulse-dot"></span>
              LIVE
            </div>
          </div>
        ),
        { duration: 3000, position: 'top-right' }
      )
    }

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data)
      
      if (message.type === 'weather') {
        const newData = message.data
        const currentTemp = newData.temperature
        
        if (currentTemp >= threshold && !alertedRef.current.has(Math.floor(Date.now() / 60000))) {
          showThresholdAlert(currentTemp, threshold)
          alertedRef.current.add(Math.floor(Date.now() / 60000))
          if (alertedRef.current.size > 10) {
            alertedRef.current.clear()
          }
        }
        
        prevTempRef.current = currentTemp
        hasInitialized.current = true
        
        setWeatherData(newData)
        setHistory(prev => [newData, ...prev].slice(0, 100))
      } else if (message.type === 'history') {
        setHistory(message.data.reverse())
      }
    }

    ws.onerror = (error) => {
      console.error('WebSocket error:', error)
      toast.error('Connection error', {
        duration: 4000,
        icon: Icons.alertTriangle,
        style: {
          background: 'rgba(30, 30, 50, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          color: '#f87171',
        }
      })
    }

    ws.onclose = () => {
      console.log('WebSocket disconnected')
      setConnected(false)
      toast.custom(
        (t) => (
          <div className={`connection-toast disconnected ${t.visible ? 'toast-enter' : 'toast-exit'}`}>
            <div className="connection-toast-icon disconnected">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <line x1="1" y1="1" x2="23" y2="23"/>
                <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/>
                <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/>
                <path d="M10.71 5.05A16 16 0 0 1 22.58 9"/>
                <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/>
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
                <line x1="12" y1="20" x2="12.01" y2="20"/>
              </svg>
            </div>
            <div className="connection-toast-content">
              <div className="connection-toast-title">Disconnected</div>
              <div className="connection-toast-message">Weather station offline</div>
            </div>
            <div className="connection-toast-status disconnected">
              OFFLINE
            </div>
          </div>
        ),
        { duration: 4000, position: 'top-right' }
      )
    }

    return () => {
      ws.close()
    }
  }, [threshold])

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const getWeatherEmoji = (temp, humidity) => {
    if (!temp) return '☀️'
    if (temp > 30) return '🔥'
    if (temp < 10) return '❄️'
    if (humidity > 80) return '🌧️'
    return '☀️'
  }

  const getConditionClass = (temp) => {
    if (temp === undefined) return ''
    if (temp > 30) return 'hot'
    if (temp < 10) return 'cold'
    return 'normal'
  }

  const getConditionText = (temp) => {
    if (temp === undefined) return '--'
    if (temp > 30) return 'Hot'
    if (temp < 10) return 'Cold'
    return 'Normal'
  }

  const getAverage = (arr, key) => {
    if (!arr.length) return '--'
    const sum = arr.reduce((acc, item) => acc + (item[key] || 0), 0)
    return (sum / arr.length).toFixed(1)
  }

  const openSettings = () => {
    navigate('/update')
  }

  return (
    <div className="app-container">
      <Toaster 
        toastOptions={{
          className: '',
          duration: 4000,
        }}
        gutter={12}
        containerStyle={{
          top: 24,
          right: 24,
        }}
      />
      <div className="gradient-bg"></div>
      
      <header className="header">
        <div className="header-left">
          <div className="logo-container">
            <div className="logo-glow"></div>
            <div className="logo">{getWeatherEmoji(weatherData?.temperature, weatherData?.humidity)}</div>
          </div>
          <div className="header-text">
            <h1>Weather Station</h1>
            <p>Real-time environmental monitoring</p>
          </div>
        </div>
        <div className="header-actions">
          <div className="connection-status">
            <span className={`status-dot ${connected ? 'connected' : 'disconnected'}`}></span>
            {connected ? 'Live Data' : 'Disconnected'}
          </div>
          <button className="settings-btn" onClick={openSettings} title="Alert Settings">
            {Icons.settings}
          </button>
        </div>
      </header>

      <div className="threshold-indicator">
        <span className="threshold-icon">{Icons.bell}</span>
        <span className="threshold-label">Alert threshold:</span>
        <span className="threshold-value">{threshold}° C</span>
      </div>

      <section className="current-weather">
        <div className="weather-card">
          <div className="weather-card-header">
            <h3>Temperature</h3>
            <span className="weather-icon">{Icons.thermometer}</span>
          </div>
          <div className="weather-card-value">
            {weatherData?.temperature !== undefined 
              ? weatherData.temperature.toFixed(1) + "° C"
              : '--'}
            <span className="weather-card-unit">° C</span>
          </div>
          <div className="weather-card-meta">
            {Icons.clock}
            <span>Updated {weatherData?.timestamp ? formatTime(weatherData.timestamp) : 'N/A'}</span>
          </div>
        </div>

        <div className="weather-card">
          <div className="weather-card-header">
            <h3>Humidity</h3>
            <span className="weather-icon">{Icons.droplet}</span>
          </div>
          <div className="weather-card-value">
            {weatherData?.humidity !== undefined 
              ? weatherData.humidity.toFixed(1) 
              : '--'}
            <span className="weather-card-unit">%</span>
          </div>
          <div className="weather-card-meta">
            {Icons.wind}
            <span>Relative humidity level</span>
          </div>
        </div>

        <div className="weather-card">
          <div className="weather-card-header">
            <h3>Status</h3>
            <span className="weather-icon">{getWeatherEmoji(weatherData?.temperature, weatherData?.humidity)}</span>
          </div>
          <div className="weather-card-value">
            <span className={`condition-badge ${getConditionClass(weatherData?.temperature)}`}>
              {getConditionText(weatherData?.temperature)}
            </span>
          </div>
          <div className="weather-card-meta">
            {Icons.activity}
            <span>Current conditions</span>
          </div>
        </div>
      </section>

      <div className="main-grid">
        <div>
          <section className="hero-section">
            <div className="hero-content">
              <div className="hero-main">
                <div className="hero-location">
                  {Icons.mapPin}
                  <span>IoT Weather Sensor</span>
                </div>
                <div className="hero-temp">
                  {weatherData?.temperature !== undefined 
                    ? weatherData.temperature.toFixed(1) 
                    : '--'}
                  <span style={{fontSize: '40px', fontWeight: 400, opacity: 0.7}}>° C</span>
                </div>
                <div className="hero-condition">
                  {getConditionText(weatherData?.temperature)} · Humidity {weatherData?.humidity?.toFixed(0) || '--'}%
                </div>
                <div className="hero-stats">
                  <div className="hero-stat">
                    <span className="hero-stat-label">Feels Like</span>
                    <span className="hero-stat-value">{weatherData?.temperature ? (weatherData.temperature + 1).toFixed(1) : '--'}° C</span>
                  </div>
                  <div className="hero-stat">
                    <span className="hero-stat-label">Records</span>
                    <span className="hero-stat-value">{history.length}</span>
                  </div>
                </div>
              </div>
              <div className="hero-visual">
                <span className="hero-weather-icon">
                  {getWeatherEmoji(weatherData?.temperature, weatherData?.humidity)}
                </span>
              </div>
            </div>
          </section>

          <WeatherChart history={history} />

          <section className="history-section">
            <div className="history-header">
              <h2 className="section-title">
                {Icons.activity}
                Weather History
              </h2>
              <span className="record-count">{history.length} readings</span>
            </div>

            {history.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">{Icons.radio}</div>
                <h3>Waiting for Data</h3>
                <p>Sensor readings will appear here in real-time...</p>
              </div>
            ) : (
              <div className="history-table">
                <table>
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Date</th>
                      <th>Temperature</th>
                      <th>Humidity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {history.map((item, index) => (
                      <tr key={index}>
                        <td className="timestamp-cell">{formatTime(item.timestamp)}</td>
                        <td className="timestamp-cell">{formatDate(item.timestamp)}</td>
                        <td className="temp-cell">{item.temperature?.toFixed(1)}° C</td>
                        <td className="humidity-cell">{item.humidity?.toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        <div className="sidebar">
          <div className={`mini-card status-card ${connected ? 'online' : ''}`}>
            <div className="mini-card-header">
              {Icons.wifi}
              <h4>Connection</h4>
            </div>
            <div className="mini-card-value">
              {connected ? 'Online' : 'Offline'}
            </div>
            <div className="mini-card-meta">
              WebSocket {connected ? 'connected' : 'disconnected'}
            </div>
          </div>

          <div className="mini-card">
            <div className="mini-card-header">
              {Icons.activity}
              <h4>Statistics</h4>
            </div>
            <div className="quick-stats">
              <div className="quick-stat">
                <div className="quick-stat-icon">{Icons.thermometer}</div>
                <div className="quick-stat-value">{getAverage(history, 'temperature')}</div>
                <div className="quick-stat-label">Avg Temp</div>
              </div>
              <div className="quick-stat">
                <div className="quick-stat-icon">{Icons.droplet}</div>
                <div className="quick-stat-value">{getAverage(history, 'humidity')}</div>
                <div className="quick-stat-label">Avg Humidity</div>
              </div>
            </div>
          </div>

          <div className="mini-card">
            <div className="mini-card-header">
              {Icons.zap}
              <h4>Latest</h4>
            </div>
            <div className="quick-stats">
              <div className="quick-stat">
                <div className="quick-stat-value">
                  {weatherData?.temperature?.toFixed(1) || '--'}° C
                </div>
                <div className="quick-stat-label">Temp</div>
              </div>
              <div className="quick-stat">
                <div className="quick-stat-value">
                  {weatherData?.humidity?.toFixed(1) || '--'}%
                </div>
                <div className="quick-stat-label">Humidity</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
