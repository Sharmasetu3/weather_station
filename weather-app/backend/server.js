import express from 'express';
import cors from 'cors';
import { WebSocketServer } from 'ws';
import { createServer } from 'http';

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

app.use(cors());
app.use(express.json());

const weatherHistory = [];

wss.on('connection', (ws) => {
    console.log('Client connected to WebSocket');
    
    if (weatherHistory.length > 0) {
        ws.send(JSON.stringify({ type: 'history', data: weatherHistory }));
    }

    ws.on('close', () => {
        console.log('Client disconnected');
    });
});

const broadcastWeather = (data) => {
    wss.clients.forEach((client) => {
        if (client.readyState === 1) {
            client.send(JSON.stringify({ type: 'weather', data }));
        }
    });
};

app.post('/weather-data', (req, res) => {
    const { temperature, humidity } = req.body;
    
    if (temperature === undefined || humidity === undefined) {
        return res.status(400).json({ error: 'Temperature and humidity are required' });
    }

    const weatherData = {
        temperature: parseFloat(temperature),
        humidity: parseFloat(humidity),
        timestamp: new Date().toISOString()
    };

    weatherHistory.push(weatherData);
    if (weatherHistory.length > 100) {
        weatherHistory.shift();
    }

    broadcastWeather(weatherData);

    res.status(201).json({ message: 'Weather data received', data: weatherData });
});

app.get('/weather-history', (req, res) => {
    res.json(weatherHistory);
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`WebSocket server running on ws://localhost:${PORT}`);
});