# AI Tools Client

This is a React frontend application built with Create React App (CRA) for the AI Tools Hub.

## Project Structure

```
client/
├── src/                    # React application source code
│   ├── App.js             # Main React component
│   ├── App.css            # Main component styles
│   ├── index.js           # React entry point
│   └── index.css          # Base styles
├── public/                 # Public assets for React
│   └── index.html         # React template HTML
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## Available Scripts

In the client directory, you can run:

### `npm start`

Runs the React app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload when you make changes.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

## Features

- **Modern React 18** with hooks and functional components
- **Complete AI Tools Hub Website** converted to React components
- **API Integration** with backend server endpoints
- **Responsive Design** with modern CSS and animations
- **Interactive Elements** including mobile navigation and forms
- **Server Communication** via RESTful APIs

## What's Included

- **Navigation**: Fixed navbar with mobile menu
- **Hero Section**: Landing area with call-to-action
- **Tools Section**: Grid of AI tools with icons and descriptions
- **Categories**: Tool categories in card layout
- **About Section**: Company information with statistics
- **Contact Form**: Functional form with server integration
- **Footer**: Links and social media icons

## Technology Stack

- **React 18**: Modern React with hooks
- **CSS3**: Advanced styling with CSS Grid, Flexbox, and animations
- **JavaScript ES6+**: Modern JavaScript features
- **Font Awesome**: Icon library
- **Google Fonts**: Inter font family
- **API Integration**: Fetch API for backend communication

## Development

- **Component-Based**: Modular React components
- **State Management**: React hooks for component state
- **API Calls**: Fetch data from backend endpoints
- **Responsive Design**: Mobile-first approach
- **Hot Reloading**: Automatic browser refresh on changes

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```

3. **Open browser** at http://localhost:3000

## Backend Integration

The React app connects to the Express backend server:
- **Proxy Configuration**: Automatically routes API calls to backend
- **API Endpoints**: Fetches tools, categories, and handles form submissions
- **Real-time Data**: Dynamic content from server APIs
