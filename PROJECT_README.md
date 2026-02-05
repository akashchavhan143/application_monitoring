# Application Monitoring Dashboard

A professional React application for monitoring application health and status.

## Features

- **Dashboard**: View all monitored applications with real-time status updates
- **Add Applications**: Form to register new applications for monitoring
- **Application Details**: Detailed view with metrics (CPU, Memory, Response Time)
- **Auto-refresh**: Dashboard updates every 5 seconds
- **Responsive Design**: Built with Ant Design components

## Tech Stack

- React 19 with functional components and hooks
- Ant Design for UI components
- React Router for navigation
- Axios for API calls
- Vite for build tooling

## Project Structure

```
src/
├── components/
│   ├── AppCard.jsx       # Application card component
│   ├── StatusBadge.jsx   # Status indicator component
│   └── Navbar.jsx        # Navigation component
├── pages/
│   ├── Dashboard.jsx     # Main dashboard page
│   ├── AddApplication.jsx # Add new app form
│   └── ApplicationDetails.jsx # App details and metrics
├── services/
│   └── api.js           # API service layer
├── App.jsx              # Main app component
└── main.jsx            # Entry point
```

## API Endpoints

- `GET /api/apps` - Get all applications
- `POST /api/apps` - Create new application
- `GET /api/apps/{id}` - Get application details
- `POST /api/apps/{id}/restart` - Restart application
- `GET /api/apps/{id}/metrics` - Get application metrics

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Configuration

Update the API base URL in `src/services/api.js` to match your backend server.