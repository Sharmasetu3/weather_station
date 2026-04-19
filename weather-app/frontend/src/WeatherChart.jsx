import { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import './App.css'

const Icons = {
  activity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="chart-tooltip-label">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} className="chart-tooltip-value" style={{ color: entry.color }}>
            {entry.name}: <strong>{entry.value}{entry.name === 'Temperature' ? '° C' : '%'}</strong>
          </p>
        ))}
      </div>
    )
  }
  return null
}

function WeatherChart({ history }) {
  const maxDataPoints = 30

  const chartData = useMemo(() => {
    if (history.length === 0) return []
    const slicedHistory = history.slice(0, maxDataPoints).reverse()
    return slicedHistory.map((item, idx) => ({
      time: new Date(item.timestamp).toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false 
      }),
      temperature: parseFloat(item.temperature?.toFixed(1)),
      humidity: parseFloat(item.humidity?.toFixed(1)),
      index: slicedHistory.length - idx
    }))
  }, [history])

  if (history.length < 2) {
    return (
      <div className="chart-container">
        <div className="chart-header">
          <div className="chart-title">
            <div className="chart-icon">{Icons.activity}</div>
            <div>
              <h3>Live Chart</h3>
              <p>Temperature & Humidity over time</p>
            </div>
          </div>
        </div>
        <div className="chart-empty">
          <div className="chart-empty-icon">{Icons.activity}</div>
          <h4>Waiting for data...</h4>
          <p>Chart will appear once we have enough readings</p>
        </div>
      </div>
    )
  }

  return (
    <div className="chart-container">
      <div className="chart-header">
        <div className="chart-title">
          <div className="chart-icon">{Icons.activity}</div>
          <div>
            <h3>Live Chart</h3>
            <p>Temperature & Humidity over time</p>
          </div>
        </div>
        <div className="chart-legend">
          <div className="legend-item">
            <span className="legend-dot temp"></span>
            <span className="legend-label">Temperature (° C)</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot humidity"></span>
            <span className="legend-label">Humidity (%)</span>
          </div>
        </div>
      </div>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="humidityGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
            />
            <YAxis 
              yAxisId="temp"
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              domain={['auto', 'auto']}
            />
            <YAxis 
              yAxisId="humidity"
              orientation="right"
              stroke="#64748b"
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              yAxisId="temp"
              type="monotone" 
              dataKey="temperature" 
              name="Temperature"
              stroke="#f97316" 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: '#f97316', stroke: '#fff', strokeWidth: 2 }}
              animationDuration={300}
            />
            <Line 
              yAxisId="humidity"
              type="monotone" 
              dataKey="humidity" 
              name="Humidity"
              stroke="#06b6d4" 
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: '#06b6d4', stroke: '#fff', strokeWidth: 2 }}
              animationDuration={300}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default WeatherChart
