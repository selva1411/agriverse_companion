# AgriVerse Companion Backend

This is the backend server for the AgriVerse Companion application with real-time data capabilities.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following content:
   ```
   PORT=5000
   NODE_ENV=development
   ```

### Running the Server

#### Development Mode
```bash
npm run dev
```

This will start the server with automatic restart on file changes.

#### Production Mode
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## Enhanced Features

### Dynamic Weather Data
- Real-time weather information based on location
- Automatic geocoding for accurate coordinates
- Comprehensive weather metrics (temperature, humidity, precipitation, wind speed, UV index)
- Location-based weather simulation

### Live Market Prices
- Dynamic pricing with realistic fluctuations
- Real-time updates every minute
- Multiple commodity tracking (wheat, rice, corn, soybean, cotton, etc.)
- Price trend analysis and percentage changes

### Smart Farm Statistics
- Dynamic yield calculations with efficiency metrics
- Real-time revenue tracking
- Water usage optimization data
- Automated data refreshing

## API Endpoints

### GET `/`
Returns server information and available endpoints.

### GET `/api/crops`
Returns an array of crop data with the following structure:
```json
[
  {
    "id": 1,
    "name": "Wheat",
    "status": "Growing",
    "acres": 15,
    "estimatedHarvest": "June 2026",
    "health": "Good"
  }
]
```

### POST `/api/crops`
Add a new crop to the system.

### PUT `/api/crops/:id`
Update an existing crop.

### DELETE `/api/crops/:id`
Remove a crop from the system.

### GET `/api/crops/:id`
Returns a specific crop by ID.

### GET `/api/weather`
Returns weather data. Accepts optional `location` parameter:
```
GET /api/weather?location=Mumbai,India
```

Response structure:
```json
{
  "location": "Delhi, India",
  "latitude": 28.6139,
  "longitude": 77.2090,
  "temperature": 28,
  "humidity": 65,
  "condition": "Partly Cloudy",
  "precipitation": 5,
  "windSpeed": 8,
  "pressure": 1013,
  "uvIndex": 6
}
```

### GET `/api/market-prices`
Returns dynamic market price data with the following structure:
```json
[
  {
    "commodity": "Wheat",
    "price": 2200,
    "unit": "per quintal",
    "trend": "+2.5%",
    "changeAmount": 55
  }
]
```

### GET `/api/stats`
Returns dynamic farm statistics with the following structure:
```json
{
  "totalAcres": 45,
  "activeCrops": 4,
  "totalYield": 142,
  "revenue": 180000,
  "waterUsage": 2450,
  "efficiency": 89
}
```

### GET `/api/health`
Returns server health status and uptime information.

## Environment Variables

- `PORT`: Port number for the server (default: 5000)
- `NODE_ENV`: Environment mode (development/production)

## Dependencies

- `express`: Web framework for Node.js
- `cors`: Enable Cross-Origin Resource Sharing
- `dotenv`: Load environment variables from .env file
- `axios`: HTTP client for API requests
- `node-geocoder`: Geocoding library for location services

## Development

To add new endpoints:
1. Define the route in `server.js`
2. Implement the logic with proper error handling
3. Update this README with the new endpoint documentation
4. Test the endpoint thoroughly

## Connecting to Frontend

The frontend connects to this backend using the API service in `../src/services/api.ts`. Make sure the `VITE_API_BASE_URL` in the frontend's `.env` file matches your backend server URL.

## Data Refresh Intervals

- Market prices: Every 60 seconds
- Farm statistics: Every 30 seconds
- Weather data: Cached for 10 minutes (refreshed on location change)
- Auto-refresh: Every 5 minutes for all data

## Location Support

The weather API supports major Indian cities:
- Delhi, India
- Mumbai, India
- Bangalore, India
- Chennai, India
- Kolkata, India
- Hyderabad, India
- Pune, India
- Ahmedabad, India

Additional locations can be added by modifying the frontend location selector.