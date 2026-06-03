# Machine Control System Dashboard

A robust, real-time IoT-based machine monitoring and control dashboard designed for industrial equipment management.

## Key Features

- **Real-Time Machine Monitoring**: Track the operational status of industrial equipment continuously.
- **Live Data Visualization**: View detailed metrics and sensor data through interactive, auto-updating charts.
- **Control Panel Interface**: Perform direct actions and operations on machinery with secure controls.
- **Alerts and Notifications**: Receive immediate alerts for critical system thresholds and operational anomalies.
- **Responsive Design**: Access the dashboard from desktops, tablets, or mobile devices without loss of functionality.

## Development Setup

The project requires Node.js and npm to be installed on your development machine.

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (Node Package Manager)

### Installation

1. Clone the repository to your local machine:
   ```sh
   git clone <REPOSITORY_URL>
   ```

2. Navigate to the project directory:
   ```sh
   cd <PROJECT_DIRECTORY>
   ```

3. Install the required dependencies:
   ```sh
   npm install
   ```

4. Start the development server:
   ```sh
   npm run dev
   ```

The application will be accessible at `http://localhost:8080`.

## Technical Stack

This project leverages modern frontend technologies:

- **Framework**: React with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Component Library**: shadcn/ui
- **Data Visualization**: Recharts

## Deployment Instructions

The application can be built for production and deployed to any static web hosting service.

1. Build the production bundle:
   ```sh
   npm run build
   ```

2. Deploy the generated `dist` directory to your preferred hosting provider (e.g., AWS S3, Vercel, Netlify, or Nginx).
