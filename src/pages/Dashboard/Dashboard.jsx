/**
 * Dashboard Page
 * 
 * Main weather dashboard with all functionality.
 */

import React, { useState, useEffect } from 'react';
import { useWeather } from '../../hooks/useWeather';
import { useSettings } from '../../context/SettingsContext';
import Sidebar from '../../components/Sidebar/Sidebar';
import Header from '../../components/Header/Header';
import HourlyForecast from '../../components/HourlyForecast/HourlyForecast';
import WeatherCard from '../../components/WeatherCard/WeatherCard';
import AddCityModal from '../../components/AddCityModal/AddCityModal';
import { RefreshCw, AlertCircle } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
    const { theme, toggleTheme, convertTemp, defaultCity } = useSettings();
    const [showAddCityModal, setShowAddCityModal] = useState(false);
    const [selectedDayIndex, setSelectedDayIndex] = useState(0);

    const {
        location,
        weatherData,
        loading,
        error,
        changeLocation,
        refresh,
    } = useWeather(defaultCity);

    // Apply theme to document
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    // Handle city selection from search or modal
    const handleCitySelect = (city) => {
        changeLocation(city);
        setSelectedDayIndex(0); // Reset to today
    };

    // Day navigation
    const handlePrevDay = () => {
        if (selectedDayIndex > 0) {
            setSelectedDayIndex(prev => prev - 1);
        }
    };

    const handleNextDay = () => {
        if (selectedDayIndex < 6) {
            setSelectedDayIndex(prev => prev + 1);
        }
    };

    // Get weather values with fallbacks
    const getWeatherValue = (key, defaultValue = 0) => {
        if (!weatherData?.current) return defaultValue;

        switch (key) {
            case 'humidity':
                return weatherData.current.humidity || defaultValue;
            case 'wind':
                return Math.round(weatherData.current.wind_speed * 3.6) || defaultValue; // m/s to km/h
            case 'precipitation':
                return weatherData.hourly?.[0]?.rain?.['1h'] || 0;
            case 'uv':
                return Math.round(weatherData.current.uvi) || defaultValue;
            case 'feelsLike':
                return convertTemp(weatherData.current.feels_like) || defaultValue;
            case 'rainChance':
                return Math.round((weatherData.hourly?.[0]?.pop || 0) * 100);
            default:
                return defaultValue;
        }
    };

    return (
        <div className="dashboard">
            {/* Sidebar */}
            <Sidebar
                location={location}
                weatherData={weatherData}
                loading={loading}
                onAddCity={() => setShowAddCityModal(true)}
                selectedDayIndex={selectedDayIndex}
                onPrevDay={handlePrevDay}
                onNextDay={handleNextDay}
            />

            {/* Main Content */}
            <main className="main-content">
                {/* Header */}
                <Header
                    onCitySelect={handleCitySelect}
                    isDarkMode={theme === 'dark'}
                    onToggleDarkMode={toggleTheme}
                />

                {/* Content Area */}
                <div className="content-area">
                    {/* Error Message */}
                    {error && (
                        <div className="error-banner animate-slide-up">
                            <AlertCircle size={20} />
                            <span>{error}</span>
                            <button onClick={refresh} className="retry-btn">
                                <RefreshCw size={16} />
                                Retry
                            </button>
                        </div>
                    )}

                    {/* Loading State */}
                    {loading && !weatherData && (
                        <div className="loading-state">
                            <div className="loading-spinner large" />
                            <p>Loading weather data...</p>
                        </div>
                    )}

                    {/* Weather Content */}
                    {weatherData && (
                        <>
                            {/* Hourly Forecast */}
                            <section className="forecast-section animate-fade-in">
                                <HourlyForecast
                                    hourlyData={weatherData.hourly || []}
                                    dailyData={weatherData.daily || []}
                                />
                            </section>

                            {/* Weather Details */}
                            <section className="details-section">
                                <h2 className="section-title">More details of today's weather</h2>

                                <div className="weather-grid">
                                    <WeatherCard
                                        type="humidity"
                                        value={getWeatherValue('humidity', 82)}
                                    />
                                    <WeatherCard
                                        type="wind"
                                        value={getWeatherValue('wind', 8)}
                                    />
                                    <WeatherCard
                                        type="precipitation"
                                        value={getWeatherValue('precipitation', 1.4)}
                                    />
                                    <WeatherCard
                                        type="uv"
                                        value={getWeatherValue('uv', 4)}
                                    />
                                    <WeatherCard
                                        type="feelsLike"
                                        value={getWeatherValue('feelsLike', 30)}
                                    />
                                    <WeatherCard
                                        type="rainChance"
                                        value={getWeatherValue('rainChance', 42)}
                                    />
                                </div>
                            </section>
                        </>
                    )}
                </div>
            </main>

            {/* Add City Modal */}
            <AddCityModal
                isOpen={showAddCityModal}
                onClose={() => setShowAddCityModal(false)}
                onCitySelect={handleCitySelect}
            />
        </div>
    );
};

export default Dashboard;
