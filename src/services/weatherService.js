/**
 * Weather Service - OpenWeatherMap API Integration
 * 
 * This service provides functions to fetch weather data from OpenWeatherMap API.
 * For production use, you'll need to set up your API key.
 */

import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHERMAP_API_KEY || 'demo_key';
const BASE_URL = 'https://api.openweathermap.org';

// Demo data for development without API key
const DEMO_WEATHER_DATA = {
  current: {
    temp: 27,
    feels_like: 30,
    humidity: 82,
    wind_speed: 8,
    uvi: 4,
    weather: [{ main: 'Sunny', description: 'clear sky', icon: '01d' }],
    sunrise: Math.floor(Date.now() / 1000) - 3600 * 5,
    sunset: Math.floor(Date.now() / 1000) + 3600 * 7,
  },
  hourly: Array.from({ length: 24 }, (_, i) => ({
    dt: Math.floor(Date.now() / 1000) + i * 3600,
    temp: 27 + Math.sin(i / 3) * 3,
    pop: Math.random() * 0.8,
    weather: [{ main: i % 3 === 0 ? 'Clouds' : 'Clear', icon: i < 12 ? '01d' : '01n' }],
  })),
  daily: Array.from({ length: 7 }, (_, i) => ({
    dt: Math.floor(Date.now() / 1000) + i * 86400,
    temp: { min: 22, max: 30, day: 26 + i },
    pop: Math.random() * 0.5,
    weather: [{ main: 'Clear', icon: '01d' }],
  })),
};

// Extended demo cities list for better search experience
const DEMO_CITIES = [
  // Americas
  { name: 'New York', state: 'NY', country: 'US', lat: 40.7128, lon: -74.006 },
  { name: 'Los Angeles', state: 'CA', country: 'US', lat: 34.0522, lon: -118.2437 },
  { name: 'Chicago', state: 'IL', country: 'US', lat: 41.8781, lon: -87.6298 },
  { name: 'Miami', state: 'FL', country: 'US', lat: 25.7617, lon: -80.1918 },
  { name: 'San Francisco', state: 'CA', country: 'US', lat: 37.7749, lon: -122.4194 },
  { name: 'Toronto', state: 'ON', country: 'CA', lat: 43.6532, lon: -79.3832 },
  { name: 'Mexico City', country: 'MX', lat: 19.4326, lon: -99.1332 },
  { name: 'São Paulo', country: 'BR', lat: -23.5505, lon: -46.6333 },

  // Europe
  { name: 'London', country: 'GB', lat: 51.5074, lon: -0.1278 },
  { name: 'Paris', country: 'FR', lat: 48.8566, lon: 2.3522 },
  { name: 'Berlin', country: 'DE', lat: 52.5200, lon: 13.4050 },
  { name: 'Rome', country: 'IT', lat: 41.9028, lon: 12.4964 },
  { name: 'Madrid', country: 'ES', lat: 40.4168, lon: -3.7038 },
  { name: 'Amsterdam', country: 'NL', lat: 52.3676, lon: 4.9041 },
  { name: 'Moscow', country: 'RU', lat: 55.7558, lon: 37.6173 },

  // Asia
  { name: 'Tokyo', country: 'JP', lat: 35.6762, lon: 139.6503 },
  { name: 'Beijing', country: 'CN', lat: 39.9042, lon: 116.4074 },
  { name: 'Shanghai', country: 'CN', lat: 31.2304, lon: 121.4737 },
  { name: 'Hong Kong', country: 'HK', lat: 22.3193, lon: 114.1694 },
  { name: 'Singapore', country: 'SG', lat: 1.3521, lon: 103.8198 },
  { name: 'Seoul', country: 'KR', lat: 37.5665, lon: 126.9780 },
  { name: 'Bangkok', country: 'TH', lat: 13.7563, lon: 100.5018 },

  // India
  { name: 'Mumbai', state: 'MH', country: 'IN', lat: 19.076, lon: 72.8777 },
  { name: 'Delhi', country: 'IN', lat: 28.7041, lon: 77.1025 },
  { name: 'Bangalore', state: 'KA', country: 'IN', lat: 12.9716, lon: 77.5946 },
  { name: 'Chennai', state: 'TN', country: 'IN', lat: 13.0827, lon: 80.2707 },
  { name: 'Kolkata', state: 'WB', country: 'IN', lat: 22.5726, lon: 88.3639 },
  { name: 'Hyderabad', state: 'TG', country: 'IN', lat: 17.3850, lon: 78.4867 },
  { name: 'Pune', state: 'MH', country: 'IN', lat: 18.5204, lon: 73.8567 },
  { name: 'Ahmedabad', state: 'GJ', country: 'IN', lat: 23.0225, lon: 72.5714 },

  // Middle East
  { name: 'Dubai', country: 'AE', lat: 25.2048, lon: 55.2708 },
  { name: 'Abu Dhabi', country: 'AE', lat: 24.4539, lon: 54.3773 },
  { name: 'Riyadh', country: 'SA', lat: 24.7136, lon: 46.6753 },

  // Oceania
  { name: 'Sydney', state: 'NSW', country: 'AU', lat: -33.8688, lon: 151.2093 },
  { name: 'Melbourne', state: 'VIC', country: 'AU', lat: -37.8136, lon: 144.9631 },
  { name: 'Auckland', country: 'NZ', lat: -36.8509, lon: 174.7645 },

  // Africa
  { name: 'Cairo', country: 'EG', lat: 30.0444, lon: 31.2357 },
  { name: 'Lagos', country: 'NG', lat: 6.5244, lon: 3.3792 },
  { name: 'Johannesburg', country: 'ZA', lat: -26.2041, lon: 28.0473 },
  { name: 'Cape Town', country: 'ZA', lat: -33.9249, lon: 18.4241 },
];

/**
 * Check if we're using a demo key
 */
const isDemoMode = () => API_KEY === 'demo_key' || !API_KEY;

/**
 * Get weather data for a location
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Weather data
 */
export const getWeatherData = async (lat, lon) => {
  if (isDemoMode()) {
    // Return demo data with slight variations based on coordinates
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
    return {
      ...DEMO_WEATHER_DATA,
      current: {
        ...DEMO_WEATHER_DATA.current,
        temp: Math.round(20 + Math.abs(lat) / 5),
        feels_like: Math.round(22 + Math.abs(lat) / 5),
      },
    };
  }

  try {
    const response = await axios.get(`${BASE_URL}/data/3.0/onecall`, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: 'metric',
        exclude: 'minutely,alerts',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Weather API Error:', error);
    throw new Error(getErrorMessage(error));
  }
};

/**
 * Search for cities by name
 * @param {string} query - City name to search
 * @param {number} limit - Maximum number of results
 * @returns {Promise<Array>} List of matching cities
 */
export const searchCities = async (query, limit = 8) => {
  if (!query || query.length < 2) return [];

  const searchQuery = query.toLowerCase().trim();

  if (isDemoMode()) {
    // Filter demo cities - search in name, state, and country
    await new Promise(resolve => setTimeout(resolve, 150));

    const results = DEMO_CITIES.filter(city => {
      const cityName = city.name.toLowerCase();
      const stateName = (city.state || '').toLowerCase();
      const countryName = (city.country || '').toLowerCase();

      return (
        cityName.includes(searchQuery) ||
        cityName.startsWith(searchQuery) ||
        stateName.includes(searchQuery) ||
        countryName.includes(searchQuery)
      );
    });

    // Sort by relevance - exact match first, then starts with, then contains
    results.sort((a, b) => {
      const aName = a.name.toLowerCase();
      const bName = b.name.toLowerCase();

      // Exact match
      if (aName === searchQuery) return -1;
      if (bName === searchQuery) return 1;

      // Starts with
      if (aName.startsWith(searchQuery) && !bName.startsWith(searchQuery)) return -1;
      if (bName.startsWith(searchQuery) && !aName.startsWith(searchQuery)) return 1;

      return aName.localeCompare(bName);
    });

    return results.slice(0, limit);
  }

  try {
    const response = await axios.get(`${BASE_URL}/geo/1.0/direct`, {
      params: {
        q: query,
        limit,
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Geocoding API Error:', error);
    return [];
  }
};

/**
 * Get city by coordinates (reverse geocoding)
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} City information
 */
export const getCityByCoords = async (lat, lon) => {
  if (isDemoMode()) {
    await new Promise(resolve => setTimeout(resolve, 200));
    // Find nearest demo city
    const nearest = DEMO_CITIES.reduce((prev, curr) => {
      const prevDist = Math.abs(prev.lat - lat) + Math.abs(prev.lon - lon);
      const currDist = Math.abs(curr.lat - lat) + Math.abs(curr.lon - lon);
      return currDist < prevDist ? curr : prev;
    });
    return nearest;
  }

  try {
    const response = await axios.get(`${BASE_URL}/geo/1.0/reverse`, {
      params: {
        lat,
        lon,
        limit: 1,
        appid: API_KEY,
      },
    });
    return response.data[0];
  } catch (error) {
    console.error('Reverse Geocoding Error:', error);
    return null;
  }
};

/**
 * Get user-friendly error message
 * @param {Error} error - The error object
 * @returns {string} User-friendly error message
 */
const getErrorMessage = (error) => {
  if (error.response) {
    switch (error.response.status) {
      case 401:
        return 'Invalid API key. Please check your OpenWeatherMap API key.';
      case 404:
        return 'Location not found. Please try a different city.';
      case 429:
        return 'Too many requests. Please wait a moment and try again.';
      default:
        return 'Unable to fetch weather data. Please try again later.';
    }
  }
  if (error.request) {
    return 'Network error. Please check your internet connection.';
  }
  return 'An unexpected error occurred. Please try again.';
};

/**
 * Format temperature
 * @param {number} temp - Temperature in Celsius
 * @param {boolean} showUnit - Whether to show the unit
 * @returns {string} Formatted temperature
 */
export const formatTemp = (temp, showUnit = true) => {
  const rounded = Math.round(temp);
  return showUnit ? `${rounded}°` : `${rounded}`;
};

/**
 * Get weather icon URL
 * @param {string} iconCode - OpenWeatherMap icon code
 * @param {string} size - Icon size ('', '@2x', '@4x')
 * @returns {string} Icon URL
 */
export const getWeatherIconUrl = (iconCode, size = '@2x') => {
  return `https://openweathermap.org/img/wn/${iconCode}${size}.png`;
};

/**
 * Format time from Unix timestamp
 * @param {number} timestamp - Unix timestamp
 * @param {string} format - 'time' or 'hour'
 * @returns {string} Formatted time
 */
export const formatTime = (timestamp, format = 'time') => {
  const date = new Date(timestamp * 1000);
  if (format === 'hour') {
    return date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
  }
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

export default {
  getWeatherData,
  searchCities,
  getCityByCoords,
  formatTemp,
  getWeatherIconUrl,
  formatTime,
};
