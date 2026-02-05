// Sample data for development/testing
export const sampleApps = [
  {
    id: 1,
    name: "User Service",
    status: "UP",
    healthUrl: "https://api.example.com/health",
    restartUrl: "https://api.example.com/restart",
    pollingInterval: 60,
    lastChecked: new Date().toISOString()
  },
  {
    id: 2,
    name: "Payment Service",
    status: "DOWN",
    healthUrl: "https://payment.example.com/health",
    restartUrl: "https://payment.example.com/restart",
    pollingInterval: 30,
    lastChecked: new Date(Date.now() - 300000).toISOString()
  },
  {
    id: 3,
    name: "Order Service",
    status: "UP",
    healthUrl: "https://orders.example.com/health",
    restartUrl: "https://orders.example.com/restart",
    pollingInterval: 45,
    lastChecked: new Date(Date.now() - 120000).toISOString()
  },
  {
    id: 4,
    name: "Notification Service",
    status: "UP",
    healthUrl: "https://notifications.example.com/health",
    restartUrl: "https://notifications.example.com/restart",
    pollingInterval: 90,
    lastChecked: new Date(Date.now() - 60000).toISOString()
  },
  {
    id: 5,
    name: "Analytics Service",
    status: "DOWN",
    healthUrl: "https://analytics.example.com/health",
    restartUrl: "https://analytics.example.com/restart",
    pollingInterval: 120,
    lastChecked: new Date(Date.now() - 600000).toISOString()
  }
];

export const sampleMetrics = {
  1: { cpuUsage: 45.2, memoryUsage: 512, responseTime: 150 },
  2: { cpuUsage: 85.7, memoryUsage: 1024, responseTime: 2500 },
  3: { cpuUsage: 32.1, memoryUsage: 256, responseTime: 95 },
  4: { cpuUsage: 28.9, memoryUsage: 384, responseTime: 120 },
  5: { cpuUsage: 92.3, memoryUsage: 2048, responseTime: 5000 }
};