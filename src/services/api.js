import axios from 'axios';
import { sampleApps, sampleMetrics } from './sampleData';

const API_BASE_URL = 'http://localhost:8080/api';
const USE_DEMO_DATA = true; // Set to false when backend is available

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Demo data functions
const demoAPI = {
  getApps: () => Promise.resolve({ data: sampleApps }),
  createApp: (appData) => {
    const newApp = {
      ...appData,
      id: Date.now(),
      status: 'UP',
      lastChecked: new Date().toISOString()
    };
    sampleApps.push(newApp);
    return Promise.resolve({ data: newApp });
  },
  getApp: (id) => {
    const app = sampleApps.find(app => app.id == id);
    return app ? Promise.resolve({ data: app }) : Promise.reject(new Error('App not found'));
  },
  updateApp: (id, appData) => {
    const index = sampleApps.findIndex(app => app.id == id);
    if (index !== -1) {
      sampleApps[index] = { ...sampleApps[index], ...appData };
      return Promise.resolve({ data: sampleApps[index] });
    }
    return Promise.reject(new Error('App not found'));
  },
  deleteApp: (id) => {
    const index = sampleApps.findIndex(app => app.id == id);
    if (index !== -1) {
      sampleApps.splice(index, 1);
      return Promise.resolve({ data: { message: 'App deleted' } });
    }
    return Promise.reject(new Error('App not found'));
  },
  restartApp: (id) => {
    const app = sampleApps.find(app => app.id == id);
    if (app) {
      app.status = 'UP';
      app.lastChecked = new Date().toISOString();
    }
    return Promise.resolve({ data: { message: 'Restart initiated' } });
  },
  getMetrics: (id) => {
    const metrics = sampleMetrics[id] || sampleMetrics[1];
    return Promise.resolve({ data: metrics });
  },
};

export const appsAPI = USE_DEMO_DATA ? demoAPI : {
  getApps: () => api.get('/apps'),
  createApp: (appData) => api.post('/apps', appData),
  getApp: (id) => api.get(`/apps/${id}`),
  updateApp: (id, appData) => api.put(`/apps/${id}`, appData),
  deleteApp: (id) => api.delete(`/apps/${id}`),
  restartApp: (id) => api.post(`/apps/${id}/restart`),
  getMetrics: (id) => api.get(`/apps/${id}/metrics`),
};