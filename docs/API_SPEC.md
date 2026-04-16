# 3D Civil Aviation Information Platform - API Specification

## 1. API Overview

This document describes the backend API endpoints, request/response formats, and data models for the 3D Civil Aviation Information Platform.

**Base URL:** `/api` (development: `http://localhost:4000/api`)

**Authentication:** Bearer Token (JWT)

**Response Format:** JSON

## 2. HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## 3. Common Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "perPage": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid airport code",
    "details": [
      {
        "field": "code",
        "message": "Must be a valid ICAO code"
      }
    ]
  }
}
```

## 4. Flight Endpoints

### 4.1 Get All Flights

Retrieve a list of flights with optional filtering.

**Endpoint:** `GET /api/flights`

**Query Parameters:**
```typescript
{
  origin?: string;          // ICAO/IATA code
  destination?: string;    // ICAO/IATA code
  airline?: string;        // ICAO code
  status?: string;         // scheduled, active, landed, cancelled
  dateFrom?: number;       // Unix timestamp
  dateTo?: number;         // Unix timestamp
  page?: number;           // Page number (default: 1)
  limit?: number;         // Items per page (default: 20, max: 100)
}
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "fd001",
      "callsign": "FD001",
      "aircraft": "B738",
      "origin": {
        "id": "peking",
        "icao": "ZBAA",
        "iata": "PEK",
        "name": "Beijing Capital International Airport",
        "city": "Beijing",
        "country": "China",
        "latitude": 40.0799,
        "longitude": 116.6031,
        "altitude": 35,
        "timezone": "Asia/Shanghai"
      },
      "destination": {
        "id": "lax",
        "icao": "KLAX",
        "iata": "LAX",
        "name": "Los Angeles International Airport",
        "city": "Los Angeles",
        "country": "United States",
        "latitude": 33.9416,
        "longitude": -118.4085,
        "altitude": 38,
        "timezone": "America/Los_Angeles"
      },
      "status": "active",
      "departureTime": 1704067200000,
      "arrivalTime": 1704099600000,
      "currentPosition": {
        "latitude": 55.1234,
        "longitude": 140.5678,
        "altitude": 11000,
        "heading": 45,
        "groundSpeed": 850
      }
    }
  ],
  "meta": {
    "page": 1,
    "perPage": 20,
    "total": 150,
    "totalPages": 8
  }
}
```

**Example:**
```bash
# Get all active flights
curl -X GET "http://localhost:4000/api/flights?status=active"

# Get flights from Beijing to Los Angeles
curl -X GET "http://localhost:4000/api/flights?origin=ZBAA&destination=KLAX"

# Get flights with pagination
curl -X GET "http://localhost:4000/api/flights?page=2&limit=50"
```

### 4.2 Get Flight by ID

Retrieve detailed information for a specific flight.

**Endpoint:** `GET /api/flights/:id`

**Path Parameters:**
- `id` (string, required): Flight ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "fd001",
    "callsign": "FD001",
    "aircraft": "B738",
    "airline": {
      "id": "cae",
      "icao": "CAE",
      "iata": "CA",
      "name": "Air China",
      "callsign": "AIR CHINA",
      "country": "China"
    },
    "origin": { ... },
    "destination": { ... },
    "status": "active",
    "departureTime": 1704067200000,
    "arrivalTime": 1704099600000,
    "trajectory": [
      {
        "latitude": 40.0799,
        "longitude": 116.6031,
        "altitude": 0,
        "timestamp": 1704067200000
      },
      {
        "latitude": 55.1234,
        "longitude": 140.5678,
        "altitude": 11000,
        "timestamp": 1704074400000
      }
    ],
    "currentPosition": {
      "latitude": 55.1234,
      "longitude": 140.5678,
      "altitude": 11000,
      "heading": 45,
      "groundSpeed": 850
    }
  }
}
```

**Example:**
```bash
curl -X GET "http://localhost:4000/api/flights/fd001"
```

### 4.3 Get Flight History

Retrieve historical flight data.

**Endpoint:** `GET /api/flights/:id/history`

**Path Parameters:**
- `id` (string, required): Flight ID

**Query Parameters:**
- `startTime` (number, required): Start timestamp
- `endTime` (number, required): End timestamp

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "fd001",
    "trajectory": [
      {
        "latitude": 40.0799,
        "longitude": 116.6031,
        "altitude": 0,
        "timestamp": 1704067200000
      }
    ]
  }
}
```

### 4.4 Search Flights

Search flights with advanced filters.

**Endpoint:** `POST /api/flights/search`

**Request Body:**
```json
{
  "origin": {
    "country": "China",
    "city": "Beijing"
  },
  "destination": {
    "country": "United States"
  },
  "airline": "CAE",
  "dateRange": {
    "from": 1704067200000,
    "to": 1704153600000
  },
  "aircraft": "B738"
}
```

**Response:**
```json
{
  "success": true,
  "data": [ ... ],
  "meta": {
    "page": 1,
    "perPage": 20,
    "total": 50,
    "totalPages": 3
  }
}
```

## 5. Airport Endpoints

### 5.1 Get All Airports

Retrieve a list of all airports.

**Endpoint:** `GET /api/airports`

**Query Parameters:**
- `country` (string, optional): Filter by country
- `city` (string, optional): Filter by city
- `page` (number, optional): Page number
- `limit` (number, optional): Items per page

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "peking",
      "icao": "ZBAA",
      "iata": "PEK",
      "name": "Beijing Capital International Airport",
      "city": "Beijing",
      "country": "China",
      "latitude": 40.0799,
      "longitude": 116.6031,
      "altitude": 35,
      "timezone": "Asia/Shanghai"
    }
  ],
  "meta": {
    "page": 1,
    "perPage": 50,
    "total": 50000,
    "totalPages": 1000
  }
}
```

### 5.2 Get Airport by Code

Retrieve detailed information for a specific airport.

**Endpoint:** `GET /api/airports/:code`

**Path Parameters:**
- `code` (string, required): ICAO or IATA code

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "peking",
    "icao": "ZBAA",
    "iata": "PEK",
    "name": "Beijing Capital International Airport",
    "city": "Beijing",
    "country": "China",
    "latitude": 40.0799,
    "longitude": 116.6031,
    "altitude": 35,
    "timezone": "Asia/Shanghai",
    "runways": [
      {
        "number": "18L",
        "length": 3800,
        "surface": "Concrete",
        "heading": 180
      }
    ],
    "terminals": 3,
    "statistics": {
      "annualPassengers": 100000000,
      "annualFlights": 600000
    }
  }
}
```

### 5.3 Search Airports

Search airports by name or code.

**Endpoint:** `GET /api/airports/search`

**Query Parameters:**
- `q` (string, required): Search query (min 2 characters)
- `limit` (number, optional): Max results (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "peking",
      "icao": "ZBAA",
      "iata": "PEK",
      "name": "Beijing Capital International Airport",
      "city": "Beijing",
      "country": "China"
    }
  ]
}
```

**Example:**
```bash
curl -X GET "http://localhost:4000/api/airports/search?q=Beijing"
curl -X GET "http://localhost:4000/api/airports/search?q=LAX"
```

## 6. Airline Endpoints

### 6.1 Get All Airlines

Retrieve a list of all airlines.

**Endpoint:** `GET /api/airlines`

**Query Parameters:**
- `country` (string, optional): Filter by country
- `page` (number, optional): Page number
- `limit` (number, optional): Items per page

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "cae",
      "icao": "CAE",
      "iata": "CA",
      "name": "Air China",
      "callsign": "AIR CHINA",
      "country": "China",
      "logo": "https://example.com/airline-logo.png"
    }
  ],
  "meta": {
    "page": 1,
    "perPage": 50,
    "total": 1000,
    "totalPages": 20
  }
}
```

### 6.2 Get Airline by Code

Retrieve detailed information for a specific airline.

**Endpoint:** `GET /api/airlines/:code`

**Path Parameters:**
- `code` (string, required): ICAO or IATA code

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "cae",
    "icao": "CAE",
    "iata": "CA",
    "name": "Air China",
    "callsign": "AIR CHINA",
    "country": "China",
    "logo": "https://example.com/airline-logo.png",
    "fleet": [
      {
        "type": "B738",
        "name": "Boeing 737-800",
        "count": 120
      },
      {
        "type": "B77L",
        "name": "Boeing 777-200ER",
        "count": 10
      }
    ],
    "statistics": {
      "totalFlights": 50000,
      "activeFlights": 150,
      "onTimeRate": 0.85
    }
  }
}
```

### 6.3 Get Airline Routes

Retrieve routes operated by an airline.

**Endpoint:** `GET /api/airlines/:code/routes`

**Query Parameters:**
- `page` (number, optional): Page number
- `limit` (number, optional): Items per page

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "route001",
      "origin": { "icao": "ZBAA", "name": "Beijing" },
      "destination": { "icao": "KLAX", "name": "Los Angeles" },
      "distance": 10000,
      "duration": 720,
      "frequency": 7
    }
  ]
}
```

## 7. Route Endpoints

### 7.1 Get Routes

Retrieve flight routes.

**Endpoint:** `GET /api/routes`

**Query Parameters:**
- `origin` (string, optional): Origin airport code
- `destination` (string, optional): Destination airport code
- `airline` (string, optional): Airline code
- `page` (number, optional): Page number
- `limit` (number, optional): Items per page

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "route001",
      "origin": {
        "id": "peking",
        "icao": "ZBAA",
        "iata": "PEK",
        "name": "Beijing Capital International Airport",
        "city": "Beijing",
        "country": "China"
      },
      "destination": {
        "id": "lax",
        "icao": "KLAX",
        "iata": "LAX",
        "name": "Los Angeles International Airport",
        "city": "Los Angeles",
        "country": "United States"
      },
      "distance": 10000,
      "duration": 720,
      "airline": {
        "id": "cae",
        "icao": "CAE",
        "name": "Air China"
      }
    }
  ],
  "meta": { ... }
}
```

## 8. Statistics Endpoints

### 8.1 Get Flight Statistics

Get aggregated flight statistics.

**Endpoint:** `GET /api/statistics/flights`

**Query Parameters:**
- `dateFrom` (number, optional): Start timestamp
- `dateTo` (number, optional): End timestamp
- `groupBy` (string, optional): Group by field (status, airline, origin, destination)

**Response:**
```json
{
  "success": true,
  "data": {
    "total": 150000,
    "byStatus": {
      "scheduled": 50000,
      "active": 30000,
      "landed": 68000,
      "cancelled": 2000
    },
    "byAirline": [
      { "icao": "CAE", "count": 15000 },
      { "icao": "CSN", "count": 12000 }
    ],
    "byCountry": [
      { "country": "China", "count": 30000 },
      { "country": "United States", "count": 25000 }
    ]
  }
}
```

### 8.2 Get Airport Statistics

Get airport-specific statistics.

**Endpoint:** `GET /api/statistics/airports/:code`

**Path Parameters:**
- `code` (string, required): Airport ICAO/IATA code

**Response:**
```json
{
  "success": true,
  "data": {
    "airport": {
      "icao": "ZBAA",
      "name": "Beijing Capital International Airport"
    },
    "dailyFlights": 1500,
    "topDestinations": [
      { "icao": "KLAX", "count": 30 },
      { "icao": "RJTT", "count": 25 }
    ],
    "topAirlines": [
      { "icao": "CAE", "count": 300 }
    ],
    "hourlyDistribution": [
      { "hour": 0, "count": 50 },
      { "hour": 1, "count": 30 }
    ]
  }
}
```

## 9. WebSocket API

### 9.1 Real-time Flight Updates

Connect to receive real-time flight position updates.

**Endpoint:** `ws://api.example.com/ws/flights`

**Authentication:** Query parameter `token`

**Message Format (Server to Client):**
```json
{
  "type": "flight_update",
  "data": {
    "id": "fd001",
    "position": {
      "latitude": 56.1234,
      "longitude": 141.5678,
      "altitude": 11000,
      "heading": 45,
      "groundSpeed": 850
    },
    "timestamp": 1704078000000
  }
}
```

**Message Format (Server to Client) - New Flight:**
```json
{
  "type": "flight_new",
  "data": { ... }
}
```

**Message Format (Server to Client) - Flight Landed:**
```json
{
  "type": "flight_landed",
  "data": {
    "id": "fd001",
    "arrivalTime": 1704099600000
  }
}
```

**Client to Server:**
```json
{
  "type": "subscribe",
  "flightIds": ["fd001", "fd002"]
}
```

## 10. Data Models

### 10.1 Flight

```typescript
interface Flight {
  id: string;
  callsign: string;
  aircraft: string;
  airline: Airline;
  origin: Airport;
  destination: Airport;
  status: 'scheduled' | 'active' | 'landed' | 'cancelled';
  departureTime: number;
  arrivalTime: number;
  trajectory: TrajectoryPoint[];
  currentPosition?: Position;
}

interface TrajectoryPoint {
  latitude: number;
  longitude: number;
  altitude: number;
  timestamp: number;
}

interface Position {
  latitude: number;
  longitude: number;
  altitude: number;
  heading: number;
  groundSpeed: number;
}
```

### 10.2 Airport

```typescript
interface Airport {
  id: string;
  icao: string;
  iata: string;
  name: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  altitude: number;
  timezone: string;
  runways?: Runway[];
  terminals?: number;
  statistics?: AirportStatistics;
}

interface Runway {
  number: string;
  length: number;
  surface: string;
  heading: number;
}

interface AirportStatistics {
  annualPassengers: number;
  annualFlights: number;
}
```

### 10.3 Airline

```typescript
interface Airline {
  id: string;
  icao: string;
  iata: string;
  name: string;
  callsign: string;
  country: string;
  logo?: string;
  fleet?: FleetInfo[];
  statistics?: AirlineStatistics;
}

interface FleetInfo {
  type: string;
  name: string;
  count: number;
}

interface AirlineStatistics {
  totalFlights: number;
  activeFlights: number;
  onTimeRate: number;
}
```

### 10.4 Route

```typescript
interface Route {
  id: string;
  origin: Airport;
  destination: Airport;
  distance: number;
  duration: number;
  airline: Airline;
  frequency: number;
}
```

## 11. Rate Limiting

**Limits:**
- REST API: 100 requests/minute per IP
- WebSocket: 10 connections/minute per IP
- Search: 30 requests/minute per IP

**Headers:**
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1704078060
```

**Exceeded Response:**
```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests",
    "retryAfter": 60
  }
}
```

## 12. Error Codes

| Code | Message | Description |
|------|---------|-------------|
| VALIDATION_ERROR | Invalid input | Request validation failed |
| NOT_FOUND | Resource not found | Requested resource doesn't exist |
| UNAUTHORIZED | Authentication required | Invalid or missing token |
| FORBIDDEN | Access denied | Insufficient permissions |
| RATE_LIMIT_EXCEEDED | Too many requests | Rate limit exceeded |
| INTERNAL_ERROR | Server error | Internal server error |

## 13. Authentication

### 13.1 Obtain Token

**Endpoint:** `POST /api/auth/token`

**Request:**
```json
{
  "apiKey": "your-api-key"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 86400
  }
}
```

### 13.2 Use Token

Include token in Authorization header:

```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
     http://localhost:4000/api/flights
```

## 14. Example Usage

### 14.1 JavaScript/TypeScript

```typescript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  timeout: 10000,
});

// Get all active flights
const getActiveFlights = async () => {
  try {
    const response = await api.get('/flights', {
      params: { status: 'active' }
    });
    return response.data.data;
  } catch (error) {
    console.error('Failed to fetch flights:', error);
    throw error;
  }
};

// Search airports
const searchAirports = async (query: string) => {
  const response = await api.get('/airports/search', {
    params: { q: query }
  });
  return response.data.data;
};
```

### 14.2 Python

```python
import requests

BASE_URL = 'http://localhost:4000/api'

# Get active flights
def get_active_flights():
    response = requests.get(
        f'{BASE_URL}/flights',
        params={'status': 'active'}
    )
    return response.json()['data']

# Search airports
def search_airports(query):
    response = requests.get(
        f'{BASE_URL}/airports/search',
        params={'q': query}
    )
    return response.json()['data']
```

### 14.3 cURL

```bash
# Get flights from Beijing
curl -X GET "http://localhost:4000/api/flights?origin=ZBAA"

# Get airport details
curl -X GET "http://localhost:4000/api/airports/PEK"

# Search airlines
curl -X GET "http://localhost:4000/api/airlines/search?q=Air%20China"
```

## 15. Postman Collection

A Postman collection with all endpoints is available at:
`docs/api/aviation-api.postman_collection.json`

**Import Instructions:**
1. Open Postman
2. Click "Import"
3. Select the JSON file
4. Configure environment variables:
   - `baseUrl`: http://localhost:4000/api
   - `token`: your-auth-token

---

**Document Author**: AI Assistant  
**Last Updated**: 2024-01-01  
**Version**: 1.0.0
