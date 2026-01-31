# AgriVerse Companion - Advanced Agricultural Management System

## Project Overview

AgriVerse Companion is a comprehensive farming management platform that helps farmers optimize their operations through intelligent insights and real-time data monitoring.

## How to Develop

There are several ways to work on this application:

**Local Development**

If you want to work locally using your preferred IDE, you can clone this repo and make changes. 

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd agriverse-companion

# Step 3: Install the necessary dependencies
npm i

# Step 4: Start the development server with auto-reloading and an instant preview
npm run dev
```

**GitHub Direct Edit**

- Navigate to the desired file(s)
- Click the "Edit" button (pencil icon) at the top right of the file view
- Make your changes and commit them

**GitHub Codespaces**

- Navigate to the main page of your repository
- Click on the "Code" button (green button) near the top right
- Select the "Codespaces" tab
- Click on "New codespace" to launch a new Codespace environment
- Edit files directly within the Codespace and commit your changes when done

## Technology Stack

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- React Query
- Lucide Icons

## Features

- **Crop Management**: Track and manage all your crops with detailed insights
- **Weather Monitoring**: Real-time weather data and forecasts
- **Market Analytics**: Current commodity prices and market trends
- **Water Management**: Irrigation tracking and efficiency metrics
- **Equipment Hub**: Farm machinery monitoring and maintenance
- **AI Assistant**: Intelligent farming recommendations
- **Profit Estimator**: Harvest profit calculations and projections
- **Learning Academy**: Educational resources for farmers

## Deployment

This project can be deployed to any static hosting service that supports React applications.

Common deployment options:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## Domain Configuration

Custom domains can be configured through your chosen hosting provider's DNS settings.

## Getting Started

1. Clone the repository
2. Install dependencies with `npm install`
3. Start the development server with `npm run dev`
4. Open your browser to `http://localhost:5173`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components
├── services/       # API and data services
├── types/          # TypeScript interfaces
└── App.tsx         # Main application component
```