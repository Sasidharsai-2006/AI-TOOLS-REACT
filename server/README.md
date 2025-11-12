# AI Tools Server

This is the Node.js/Express backend API server for the AI Tools application.

## Installation

In the server directory, run:

```bash
npm install
```

## Available Scripts

### `npm start`

Runs the server in production mode.

### `npm run dev`

Runs the server in development mode with nodemon for auto-restart.

## Project Structure

```
server/
├── server.js               # Main Express server file with API endpoints
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Features

- Express.js web framework
- RESTful API endpoints
- CORS enabled for frontend communication
- Body parsing middleware for JSON and form data
- Environment variable support
- API endpoints for AI tools, categories, and contact form

## API Endpoints

### `GET /api/health`
Returns server health status
```json
{
  "status": "OK",
  "timestamp": "2024-01-24T10:30:00.000Z"
}
```

### `GET /api/tools`
Returns list of AI tools
```json
{
  "tools": [
    {
      "id": 1,
      "name": "Text Generation",
      "category": "Content Creation",
      "description": "AI-powered content creation tools"
    }
  ]
}
```

### `GET /api/categories`
Returns list of tool categories
```json
{
  "categories": [
    "Content Creation",
    "Creative Design",
    "Business & Analytics"
  ]
}
```

### `POST /api/contact`
Handles contact form submissions
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Hello, I'm interested in your AI tools!"
}
```

## Environment Variables

Create a `.env` file in the server directory:

```env
PORT=5000
```

## Running the Server

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Server will run on http://localhost:5000
4. API endpoints available at http://localhost:5000/api

## Frontend Integration

The React frontend (client directory) connects to this server via:
- Proxy configuration in package.json
- API calls to `/api/*` endpoints
- CORS enabled for cross-origin requests

## Development

- **API Development**: Add new endpoints in server.js
- **Data Processing**: Implement business logic for each endpoint
- **Database Integration**: Connect to databases for persistent storage
- **Authentication**: Add user authentication and authorization
- **Validation**: Implement input validation and sanitization
