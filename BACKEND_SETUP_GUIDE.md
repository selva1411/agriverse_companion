# Backend Setup Guide for AgriVerse Companion

This guide explains how to set up and connect the backend to your frontend application.

## Project Structure

```
agriverse-companion/
├── backend/
│   ├── server.js
│   ├── .env
│   └── package.json
├── src/
│   ├── services/
│   │   └── api.ts
│   ├── types/
│   │   └── env.d.ts
│   └── ...
├── .env
└── ...
```

## Setting Up the Backend Server

### 1. Navigate to the backend directory

```bash
cd backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the backend server

```bash
# For development with auto-restart
npm run dev

# For production
npm start
```

The backend server will run on `http://localhost:5000` by default.

## API Endpoints

The backend provides the following endpoints:

- `GET /api/crops` - Get all crop data
- `GET /api/crops/:id` - Get a specific crop by ID
- `GET /api/weather` - Get weather data
- `GET /api/market-prices` - Get market price data
- `GET /api/stats` - Get farm statistics

## Connecting Frontend to Backend

### Environment Variables

The frontend uses the `.env` file in the root directory to configure the backend connection:

```
VITE_API_BASE_URL=http://localhost:5000
```

### API Service

The `src/services/api.ts` file handles all communication with the backend:

```typescript
import { apiService } from "@/services/api";

// Example usage
const fetchWeather = async () => {
  const result = await apiService.getWeather();
  if (result.data) {
    console.log(result.data); // Process weather data
  } else if (result.error) {
    console.error(result.error); // Handle error
  }
};
```

## Using React Query

The application uses React Query for data fetching, caching, and synchronization. See `src/pages/Index.tsx` for examples of how data is fetched and displayed.

## Running Both Servers Simultaneously

To run both frontend and backend simultaneously during development:

1. Terminal 1 (Backend):
   ```bash
   cd backend
   npm run dev
   ```

2. Terminal 2 (Frontend):
   ```bash
   npm run dev
   ```

## Troubleshooting

### CORS Issues
The backend includes CORS middleware to allow requests from the frontend. If you encounter CORS errors, make sure your backend is running on the configured port.

### Environment Variables
Make sure the `VITE_API_BASE_URL` in your frontend `.env` file matches your backend server URL.

### Network Issues
- Ensure both servers are running
- Check that the ports are not blocked by firewall
- Verify the backend server is accessible at the configured URL

## Adding New API Endpoints

To add new endpoints to the backend:

1. In `backend/server.js`, add a new route:
   ```javascript
   app.get('/api/new-endpoint', (req, res) => {
     // Handle request and send response
     res.json({ data: 'your data' });
   });
   ```

2. In `src/services/api.ts`, add a new service function:
   ```typescript
   getNewEndpoint: () => apiRequest<DataType>('/api/new-endpoint'),
   ```

3. Update your components to use the new endpoint.