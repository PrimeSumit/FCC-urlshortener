# URL Shortener Microservice

## Overview
This is a URL Shortener Microservice project from freeCodeCamp's Backend Development and APIs certification. It's a Node.js/Express application that provides a simple web interface for URL shortening functionality.

## Project Structure
- `index.js` - Main Express server application
- `views/index.html` - Frontend HTML interface
- `public/style.css` - CSS styling
- `package.json` - Node.js dependencies and scripts

## Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Middleware**: CORS, body-parser, dotenv
- **Port**: 5000 (configured for Replit environment)

## Recent Changes (October 6, 2025)
- Configured Express server to bind to `0.0.0.0:5000` for Replit environment
- Added body-parser middleware for handling POST requests
- Set up workflow to run the server automatically
- Configured deployment settings for autoscale deployment
- Installed all npm dependencies

## Development
The server runs on port 5000 and is accessible through the Replit webview. The workflow automatically starts the server using `npm start`.

## API Endpoints
- `GET /` - Serves the main HTML interface
- `GET /api/hello` - Test endpoint that returns a greeting
- `POST /api/shorturl` - (To be implemented) Creates a shortened URL

## Deployment
Configured for autoscale deployment using `npm start` command.

## Next Steps
This is a boilerplate project. The URL shortening functionality needs to be implemented in the `/api/shorturl` POST endpoint.
