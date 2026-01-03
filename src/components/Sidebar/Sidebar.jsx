/**
 * Sidebar Component
 * 
 * Left panel with:
 * - City skyline illustration
 * - Location info with sunrise/sunset
 * - Large temperature display
 * - Weather condition
 * - Unit toggle
 */

import React from 'react';
import { MapPin, Sunrise, Sunset, ChevronLeft, ChevronRight } from 'lucide-react';
import CityIllustration from '../CityIllustration/CityIllustration';
import { formatTime } from '../../services/weatherService';
import { useSettings } from '../../context/SettingsContext';
import './Sidebar.css';

const Sidebar = ({
    location,
    weatherData,
    loading,
    onAddCity,
    selectedDayIndex = 0,
    onPrevDay,
    onNextDay
}) => {
    const { unit, toggleUnit, convertTemp } = useSettings();
    const current = weatherData?.current;
    const daily = weatherData?.daily;
    const weather = current?.weather?.[0];

    // Get temperature based on selected day
    const getTemperature = () => {
        if (selectedDayIndex === 0) {
            return current?.temp;
        }
        return daily?.[selectedDayIndex]?.temp?.day;
    };

    // Get weather condition based on selected day
    const getWeatherCondition = () => {
        if (selectedDayIndex === 0) {
            return weather;
        }
        return daily?.[selectedDayIndex]?.weather?.[0];
    };

    const displayWeather = getWeatherCondition();
    const displayTemp = getTemperature();

    // Format date for selected day
    const formatDate = () => {
        const date = new Date();
        date.setDate(date.getDate() + selectedDayIndex);

        if (selectedDayIndex === 0) {
            return `Today, ${date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}`;
        }

        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            day: 'numeric',
            month: 'short'
        });
    };

    // Get weather icon based on condition
    const getWeatherEmoji = (condition) => {
        const conditionMap = {
            'Clear': '☀️',
            'Clouds': '☁️',
            'Rain': '🌧️',
            'Drizzle': '🌦️',
            'Thunderstorm': '⛈️',
            'Snow': '❄️',
            'Mist': '🌫️',
            'Fog': '🌫️',
            'Haze': '🌫️',
        };
        return conditionMap[condition] || '☀️';
    };

    return (
        <aside className="sidebar">
            {/* Top Controls */}
            <div className="sidebar-top">
                <button
                    className="sidebar-btn"
                    aria-label="Add location"
                    onClick={onAddCity}
                >
                    <span className="plus-icon">+</span>
                </button>
                <div className="unit-toggle" onClick={toggleUnit}>
                    <span className={`unit ${unit === 'celsius' ? 'active' : ''}`}>°C</span>
                    <span className="unit-divider">|</span>
                    <span className={`unit ${unit === 'fahrenheit' ? 'active' : ''}`}>°F</span>
                </div>
            </div>

            {/* Location Info */}
            <div className="location-info">
                <div className="location-name">
                    <MapPin size={14} />
                    <span>{location?.name}{location?.country ? `, ${location.country}` : ''}</span>
                </div>
                <div className="sun-times">
                    <div className="sun-time">
                        <Sunrise size={14} />
                        <span>{current?.sunrise ? formatTime(current.sunrise) : '--:--'}</span>
                    </div>
                    <div className="sun-time">
                        <Sunset size={14} />
                        <span>{current?.sunset ? formatTime(current.sunset) : '--:--'}</span>
                    </div>
                </div>
            </div>

            {/* City Illustration */}
            <div className="illustration-wrapper">
                <CityIllustration
                    weatherCondition={displayWeather?.main}
                    isDay={true}
                />
            </div>

            {/* Temperature Display */}
            <div className="temperature-section">
                <div className="temp-navigation">
                    <button
                        className="nav-btn"
                        onClick={onPrevDay}
                        aria-label="Previous day"
                        disabled={selectedDayIndex === 0}
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <div className="temp-display">
                        {loading ? (
                            <div className="temp-loading animate-pulse">--°</div>
                        ) : (
                            <span className="temp-value">
                                {displayTemp ? convertTemp(displayTemp) : '--'}
                                <span className="temp-degree">°</span>
                            </span>
                        )}
                    </div>
                    <button
                        className="nav-btn"
                        onClick={onNextDay}
                        aria-label="Next day"
                        disabled={selectedDayIndex >= 6}
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>

                <div className="weather-condition">
                    <span className="condition-emoji">{getWeatherEmoji(displayWeather?.main)}</span>
                    <span className="condition-text">{displayWeather?.main || 'Loading...'}</span>
                </div>
            </div>

            {/* Date Display */}
            <div className="date-display">
                {formatDate()}
            </div>
        </aside>
    );
};

export default Sidebar;
