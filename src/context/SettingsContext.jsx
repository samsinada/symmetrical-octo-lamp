/**
 * App Settings Context
 * 
 * Global settings for the weather dashboard.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext(null);

const DEFAULT_SETTINGS = {
    unit: 'celsius', // 'celsius' or 'fahrenheit'
    theme: 'light', // 'light' or 'dark'
    savedCities: [],
    defaultCity: {
        name: 'New York',
        state: 'NY',
        country: 'US',
        lat: 40.7128,
        lon: -74.006,
    },
};

export const SettingsProvider = ({ children }) => {
    const [settings, setSettings] = useState(DEFAULT_SETTINGS);

    // Load settings from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('weather_settings');
        if (saved) {
            try {
                setSettings({ ...DEFAULT_SETTINGS, ...JSON.parse(saved) });
            } catch (e) {
                console.error('Failed to parse settings:', e);
            }
        }
    }, []);

    // Save settings to localStorage
    const saveSettings = (newSettings) => {
        const updated = { ...settings, ...newSettings };
        setSettings(updated);
        localStorage.setItem('weather_settings', JSON.stringify(updated));
    };

    /**
     * Toggle temperature unit
     */
    const toggleUnit = () => {
        const newUnit = settings.unit === 'celsius' ? 'fahrenheit' : 'celsius';
        saveSettings({ unit: newUnit });
    };

    /**
     * Toggle theme
     */
    const toggleTheme = () => {
        const newTheme = settings.theme === 'light' ? 'dark' : 'light';
        saveSettings({ theme: newTheme });
    };

    /**
     * Add a city to saved list
     */
    const addCity = (city) => {
        const exists = settings.savedCities.some(
            c => c.lat === city.lat && c.lon === city.lon
        );
        if (!exists) {
            const updated = [...settings.savedCities, city];
            saveSettings({ savedCities: updated });
            return true;
        }
        return false;
    };

    /**
     * Remove a city from saved list
     */
    const removeCity = (city) => {
        const updated = settings.savedCities.filter(
            c => !(c.lat === city.lat && c.lon === city.lon)
        );
        saveSettings({ savedCities: updated });
    };

    /**
     * Set default city
     */
    const setDefaultCity = (city) => {
        saveSettings({ defaultCity: city });
    };

    /**
     * Convert temperature based on current unit
     */
    const convertTemp = (celsius) => {
        if (settings.unit === 'fahrenheit') {
            return Math.round((celsius * 9 / 5) + 32);
        }
        return Math.round(celsius);
    };

    /**
     * Get unit symbol
     */
    const getUnitSymbol = () => {
        return settings.unit === 'celsius' ? '°C' : '°F';
    };

    const value = {
        ...settings,
        toggleUnit,
        toggleTheme,
        addCity,
        removeCity,
        setDefaultCity,
        convertTemp,
        getUnitSymbol,
        saveSettings,
    };

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
};

/**
 * Custom hook to use settings context
 */
export const useSettings = () => {
    const context = useContext(SettingsContext);
    if (!context) {
        throw new Error('useSettings must be used within a SettingsProvider');
    }
    return context;
};

export default SettingsContext;
