/**
 * WeatherCard Component
 * 
 * Reusable card for weather details:
 * - Humidity, Wind, Precipitation
 * - UV Index, Feels Like, Chance of Rain
 */

import React from 'react';
import {
    Droplets,
    Wind,
    CloudRain,
    Sun,
    Thermometer,
    Umbrella
} from 'lucide-react';
import './WeatherCard.css';

// Card type configurations
const CARD_CONFIGS = {
    humidity: {
        icon: Droplets,
        title: 'Humidity',
        unit: '%',
        levels: ['good', 'normal', 'bad'],
        getLevelIndex: (value) => value < 40 ? 0 : value < 70 ? 1 : 2,
        formatValue: (value) => `${value}%`,
        getDescription: (value) => value < 40 ? 'Low' : value < 70 ? 'Normal' : 'High',
    },
    wind: {
        icon: Wind,
        title: 'Wind',
        unit: 'km/h',
        formatValue: (value) => `${value} km/h`,
        hasGauge: true,
        maxValue: 40,
    },
    precipitation: {
        icon: CloudRain,
        title: 'Precipitation',
        unit: 'cm',
        formatValue: (value) => `${value} cm`,
        hasScale: true,
        scaleMax: 90,
        scaleMarks: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90],
    },
    uv: {
        icon: Sun,
        title: 'UV index',
        levels: ['0-2', '3-5', '6-7', '8-10', '11+'],
        getLevelIndex: (value) => value <= 2 ? 0 : value <= 5 ? 1 : value <= 7 ? 2 : value <= 10 ? 3 : 4,
        formatValue: (value) => value,
        getDescription: (value) => {
            if (value <= 2) return 'Low';
            if (value <= 5) return 'Moderate';
            if (value <= 7) return 'High';
            if (value <= 10) return 'Very High';
            return 'Extreme';
        },
    },
    feelsLike: {
        icon: Thermometer,
        title: 'Feels like',
        unit: '°',
        formatValue: (value) => `${value}°`,
        hasThermometer: true,
    },
    rainChance: {
        icon: Umbrella,
        title: 'Chance of rain',
        unit: '%',
        formatValue: (value) => `${value}%`,
        hasPercentBar: true,
        marks: ['0%', '25%', '50%', '75%', '100%'],
    },
};

const WeatherCard = ({ type, value, className = '' }) => {
    const config = CARD_CONFIGS[type];
    if (!config) return null;

    const IconComponent = config.icon;
    const levelIndex = config.getLevelIndex?.(value);

    return (
        <div className={`weather-card card ${className}`}>
            <div className="card-header">
                <span className="card-title">{config.title}</span>
                <IconComponent size={20} className="card-icon" />
            </div>

            <div className="card-content">
                <div className="card-value">
                    <span className="value-number">{config.formatValue(value)}</span>
                    {config.getDescription && (
                        <span className="value-description">{config.getDescription(value)}</span>
                    )}
                </div>

                {/* Level Indicator */}
                {config.levels && (
                    <div className="level-indicator">
                        {config.levels.map((level, index) => (
                            <div key={level} className="level-item">
                                <div
                                    className={`level-bar ${index <= levelIndex ? 'active' : ''}`}
                                />
                                <span className="level-label">{level}</span>
                            </div>
                        ))}
                    </div>
                )}

                {/* Wind Gauge */}
                {config.hasGauge && (
                    <div className="wind-gauge">
                        <svg viewBox="0 0 100 60" className="gauge-svg">
                            {/* Background arc */}
                            <path
                                d="M 10 55 A 40 40 0 0 1 90 55"
                                fill="none"
                                stroke="#E5E7EB"
                                strokeWidth="6"
                                strokeLinecap="round"
                            />
                            {/* Value arc */}
                            <path
                                d="M 10 55 A 40 40 0 0 1 90 55"
                                fill="none"
                                stroke="#3B82F6"
                                strokeWidth="6"
                                strokeLinecap="round"
                                strokeDasharray={`${(value / config.maxValue) * 126} 126`}
                            />
                            {/* Needle */}
                            <line
                                x1="50"
                                y1="55"
                                x2={50 + 30 * Math.cos(Math.PI - (value / config.maxValue) * Math.PI)}
                                y2={55 - 30 * Math.sin(Math.PI - (value / config.maxValue) * Math.PI)}
                                stroke="#1E293B"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                            <circle cx="50" cy="55" r="4" fill="#1E293B" />
                        </svg>
                        <div className="gauge-labels">
                            <span>0</span>
                            <span>10</span>
                            <span>20</span>
                            <span>30</span>
                            <span>40</span>
                        </div>
                    </div>
                )}

                {/* Scale Indicator */}
                {config.hasScale && (
                    <div className="scale-indicator">
                        <div className="scale-bar">
                            <div
                                className="scale-fill"
                                style={{ width: `${(value / config.scaleMax) * 100}%` }}
                            />
                        </div>
                        <div className="scale-marks">
                            {config.scaleMarks.map((mark) => (
                                <span key={mark}>{mark}</span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Percent Bar */}
                {config.hasPercentBar && (
                    <div className="percent-bar-wrapper">
                        <div className="percent-bar">
                            <div
                                className="percent-fill"
                                style={{ width: `${value}%` }}
                            />
                        </div>
                        <div className="percent-marks">
                            {config.marks.map((mark) => (
                                <span key={mark}>{mark}</span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Thermometer */}
                {config.hasThermometer && (
                    <div className="thermometer">
                        <div className="thermometer-scale">
                            <span>0°</span>
                            <span>25°</span>
                            <span>50°</span>
                        </div>
                        <div className="thermometer-bar">
                            <div
                                className="thermometer-fill"
                                style={{ height: `${Math.min(100, (value / 50) * 100)}%` }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WeatherCard;
