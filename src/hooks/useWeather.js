/**
 * useWeather Hook - Weather Data Management
 * 
 * Custom hook for fetching and managing weather data state.
 */

import { useState, useEffect, useCallback } from 'react';
import { getWeatherData, getCityByCoords } from '../services/weatherService';

// Default location (New York)
const DEFAULT_LOCATION = {
    name: 'New York',
    state: 'NY',
    country: 'US',
    lat: 40.7128,
    lon: -74.006,
};

/**
 * Custom hook for weather data management
 * @param {Object} initialLocation - Initial location object
 * @returns {Object} Weather state and handlers
 */
export const useWeather = (initialLocation = DEFAULT_LOCATION) => {
    const [location, setLocation] = useState(initialLocation);
    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    /**
     * Fetch weather data for current location
     */
    const fetchWeather = useCallback(async () => {
        if (!location.lat || !location.lon) return;

        setLoading(true);
        setError(null);

        try {
            const data = await getWeatherData(location.lat, location.lon);
            setWeatherData(data);
        } catch (err) {
            setError(err.message);
            setWeatherData(null);
        } finally {
            setLoading(false);
        }
    }, [location.lat, location.lon]);

    /**
     * Change to a new location
     */
    const changeLocation = useCallback((newLocation) => {
        setLocation(newLocation);
    }, []);

    /**
     * Use browser geolocation to get current position
     */
    const useCurrentLocation = useCallback(async () => {
        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            return;
        }

        setLoading(true);

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;

                try {
                    const cityInfo = await getCityByCoords(latitude, longitude);
                    if (cityInfo) {
                        setLocation({
                            name: cityInfo.name,
                            state: cityInfo.state,
                            country: cityInfo.country,
                            lat: latitude,
                            lon: longitude,
                        });
                    } else {
                        setLocation({
                            name: 'Current Location',
                            lat: latitude,
                            lon: longitude,
                        });
                    }
                } catch (err) {
                    setLocation({
                        name: 'Current Location',
                        lat: latitude,
                        lon: longitude,
                    });
                }
            },
            (err) => {
                setError('Unable to get your location. Please search for a city.');
                setLoading(false);
            }
        );
    }, []);

    /**
     * Refresh weather data
     */
    const refresh = useCallback(() => {
        fetchWeather();
    }, [fetchWeather]);

    // Fetch weather when location changes
    useEffect(() => {
        fetchWeather();
    }, [fetchWeather]);

    return {
        location,
        weatherData,
        loading,
        error,
        changeLocation,
        useCurrentLocation,
        refresh,
    };
};

export default useWeather;
