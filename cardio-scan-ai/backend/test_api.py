import requests
import json

data = {
    "age": 18250,
    "gender": 1,
    "height": 168.0,
    "weight": 62.0,
    "ap_hi": 110.0,
    "ap_lo": 80.0,
    "cholesterol": 1,
    "gluc": 1,
    "smoke": 0,
    "alco": 0,
    "active": 1
}

try:
    response = requests.post("http://127.0.0.1:8001/predict", json=data)
    print(f"Status: {response.status_code}")
    print(f"Response: {json.dumps(response.json(), indent=2)}")
except Exception as e:
    print(f"Error: {e}")
