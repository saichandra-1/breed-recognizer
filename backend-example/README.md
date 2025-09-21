# Backend API Example

This is a simple Flask backend server that you can use to test the Buffalo Breed Recognition mobile app.

## Features

- **Image Upload**: Accepts image files via POST request
- **Mock Prediction**: Returns random breed predictions for testing
- **CORS Enabled**: Works with mobile app development
- **Health Check**: Basic health monitoring endpoint
- **Breed Information**: Returns detailed breed data

## Setup

1. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the server**
   ```bash
   python server.py
   ```

3. **Test the API**
   ```bash
   # Health check
   curl http://localhost:5000/health
   
   # Get breeds list
   curl http://localhost:5000/breeds
   ```

## API Endpoints

### POST /predict
Predicts buffalo breed from uploaded image.

**Request:**
- Content-Type: multipart/form-data
- Body: image file

**Response:**
```json
{
  "breed": "Murrah Buffalo",
  "confidence": 87.3,
  "details": "A high-yielding dairy buffalo breed...",
  "features": ["High milk yield", "Disease resistant"],
  "milkYield": "2000-3000 liters per lactation",
  "origin": "Haryana, India"
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "message": "Buffalo Breed Recognition API is running"
}
```

### GET /breeds
Get list of all supported breeds.

**Response:**
```json
{
  "breeds": [
    {
      "name": "Murrah Buffalo",
      "description": "...",
      "features": [...],
      "milkYield": "...",
      "origin": "..."
    }
  ]
}
```

## Integration with Mobile App

1. **Update API URL** in `app/config/api.ts`:
   ```typescript
   BASE_URL: 'http://localhost:5000'  // For local development
   // or
   BASE_URL: 'https://your-deployed-api.com'  // For production
   ```

2. **Disable mock data** in `app/index.tsx`:
   ```typescript
   const result = await processImage(imageUri, false); // Set to false
   ```

## Production Deployment

For production deployment, consider:

- Using a production WSGI server (Gunicorn, uWSGI)
- Adding authentication and rate limiting
- Implementing real ML model inference
- Adding database for storing results
- Using cloud storage for images
- Adding logging and monitoring

## Notes

- This is a mock implementation for testing purposes
- In production, replace the `predict_breed()` function with actual ML model inference
- The server automatically cleans up uploaded files after processing
- CORS is enabled for all origins (adjust for production security)
