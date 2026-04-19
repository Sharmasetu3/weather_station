import serial
import time
import requests   

# Backend URL
API_URL = "http://localhost:3001/weather-data"

# Open serial port
ser = serial.Serial("COM6", 115200, timeout=1)

time.sleep(3)
ser.reset_input_buffer()

print("Listening to Pico...\n")

while True:
    try:
        line = ser.readline()

        if not line:
            continue

        line = line.decode('utf-8', errors='ignore').strip()

        if not line:
            continue

        print("Received:", line)

        # ✅ Parse data
        if line.startswith("TEMP"):
            parts = line.split(";")

            if len(parts) != 2:
                print("Invalid format")
                continue

            temp = parts[0].split(":")[1]
            hum = parts[1].split(":")[1]

            print(f"Temperature = {temp}°C")
            print(f"Humidity = {hum}%")

            # 🔥 SEND TO BACKEND
            data = {
                "temperature": temp,
                "humidity": hum
            }

            try:
                response = requests.post(API_URL, json=data)
                print("Sent to backend:", response.status_code)
            except Exception as e:
                print("POST Error:", e)

            print("------------------")

        elif line == "ERROR":
            print("Sensor Error from Pico")

    except Exception as e:
        print("Runtime Error:", e)