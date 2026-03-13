import axios from 'axios';
import { mockAttacks, mockStats, mockHoneypots, mockSystemMetrics, mockAIDecisions } from '../mockData';

const API_URL = 'http://localhost:5000/api';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const getAttacks = async () => {
  try {
    const response = await axios.get(`${API_URL}/attacks`);
    return response.data;
  } catch (error) {
    await delay(300);
    return mockAttacks;
  }
};

export const getStats = async () => {
  try {
    const response = await axios.get(`${API_URL}/stats`);
    return response.data;
  } catch (error) {
    await delay(300);
    return mockStats;
  }
};

export const getHoneypots = async () => {
  try {
    const response = await axios.get(`${API_URL}/honeypots`);
    return response.data;
  } catch (error) {
    await delay(300);
    return mockHoneypots;
  }
};

export const getAIDecisions = async () => {
  try {
    const response = await axios.get(`${API_URL}/ai-decisions`);
    return response.data;
  } catch (error) {
    await delay(300);
    return mockAIDecisions;
  }
};

export const getSystemMetrics = async () => {
  try {
    const response = await axios.get(`${API_URL}/metrics`);
    return response.data;
  } catch (error) {
    await delay(300);
    return mockSystemMetrics;
  }
};
