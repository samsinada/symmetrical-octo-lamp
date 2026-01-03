/**
 * HourlyForecast Component
 * 
 * Area chart showing:
 * - Hourly temperature or precipitation
 * - Weather icons
 * - Interactive controls
 */

import React, { useState } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from 'recharts';
import { ChevronDown, ChevronRight, X } from 'lucide-react';
import { formatTime } from '../../services/weatherService';
import { useSettings } from '../../context/SettingsContext';
import './HourlyForecast.css';

const HourlyForecast = ({ hourlyData = [], dailyData = [] }) => {
    const { convertTemp } = useSettings();
    const [displayMode, setDisplayMode] = useState('precipitation'); // 'precipitation' or 'temperature'
    const [showDropdown, setShowDropdown] = useState(false);
    const [showWeekly, setShowWeekly] = useState(false);

    // Process hourly data for chart
    const chartData = hourlyData.slice(0, 12).map((hour, index) => ({
        time: index === 0 ? 'Now' : formatTime(hour.dt, 'hour'),
        temp: convertTemp(hour.temp),
        pop: Math.round((hour.pop || 0) * 100),
        icon: hour.weather?.[0]?.icon || '01d',
        condition: hour.weather?.[0]?.main || 'Clear',
    }));

    // Get weather icon component
    const getWeatherIcon = (condition) => {
        const icons = {
            'Clear': '☀️',
            'Clouds': '☁️',
            'Rain': '🌧️',
            'Drizzle': '🌦️',
            'Thunderstorm': '⛈️',
            'Snow': '❄️',
            'Mist': '🌫️',
        };
        return icons[condition] || '☀️';
    };

    // Format day name
    const formatDayName = (timestamp) => {
        const date = new Date(timestamp * 1000);
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        if (date.toDateString() === today.toDateString()) return 'Today';
        if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
        return date.toLocaleDateString('en-US', { weekday: 'short' });
    };

    // Custom tooltip
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="chart-tooltip">
                    <div className="tooltip-temp">{data.temp}°</div>
                    <div className="tooltip-pop">{data.pop}% rain</div>
                </div>
            );
        }
        return null;
    };

    // Toggle display mode
    const handleModeChange = (mode) => {
        setDisplayMode(mode);
        setShowDropdown(false);
    };

    return (
        <div className="hourly-forecast card">
            <div className="forecast-header">
                <h3 className="forecast-title">Upcoming hours</h3>
                <div className="forecast-controls">
                    {/* Dropdown for display mode */}
                    <div className="dropdown-container">
                        <button
                            className="mode-dropdown"
                            onClick={() => setShowDropdown(!showDropdown)}
                        >
                            <span>
                                {displayMode === 'precipitation' ? 'Rain precipitation' : 'Temperature'}
                            </span>
                            <ChevronDown size={16} />
                        </button>
                        {showDropdown && (
                            <>
                                <div className="dropdown-overlay" onClick={() => setShowDropdown(false)} />
                                <div className="mode-dropdown-menu">
                                    <button
                                        className={`dropdown-option ${displayMode === 'precipitation' ? 'active' : ''}`}
                                        onClick={() => handleModeChange('precipitation')}
                                    >
                                        Rain precipitation
                                    </button>
                                    <button
                                        className={`dropdown-option ${displayMode === 'temperature' ? 'active' : ''}`}
                                        onClick={() => handleModeChange('temperature')}
                                    >
                                        Temperature
                                    </button>
                                </div>
                            </>
                        )}
                    </div>

                    <button
                        className={`next-days-btn ${showWeekly ? 'active' : ''}`}
                        onClick={() => setShowWeekly(!showWeekly)}
                    >
                        <span>Next days</span>
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

            {/* Weekly Forecast View */}
            {showWeekly ? (
                <div className="weekly-forecast">
                    <div className="weekly-header">
                        <h4>7-Day Forecast</h4>
                        <button className="close-weekly" onClick={() => setShowWeekly(false)}>
                            <X size={16} />
                        </button>
                    </div>
                    <div className="weekly-list">
                        {dailyData.slice(0, 7).map((day, index) => (
                            <div key={index} className="weekly-day">
                                <span className="day-name">{formatDayName(day.dt)}</span>
                                <span className="day-icon">{getWeatherIcon(day.weather?.[0]?.main)}</span>
                                <span className="day-temp-high">{convertTemp(day.temp?.max || day.temp?.day || 28)}°</span>
                                <span className="day-temp-low">{convertTemp(day.temp?.min || day.temp?.day - 5 || 22)}°</span>
                                <div className="day-rain">
                                    <div
                                        className="rain-bar"
                                        style={{ width: `${Math.round((day.pop || 0) * 100)}%` }}
                                    />
                                    <span>{Math.round((day.pop || 0) * 100)}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <>
                    {/* Weather Icons Row */}
                    <div className="hourly-icons">
                        {chartData.map((hour, index) => (
                            <div key={index} className="hour-icon-item">
                                <span className="hour-icon">{getWeatherIcon(hour.condition)}</span>
                                <span className="hour-temp">{hour.temp}°</span>
                            </div>
                        ))}
                    </div>

                    {/* Chart */}
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={180}>
                            <AreaChart
                                data={chartData}
                                margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
                            >
                                <defs>
                                    <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.4} />
                                        <stop offset="100%" stopColor="#3B82F6" stopOpacity={0.05} />
                                    </linearGradient>
                                    <linearGradient id="precipGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.4} />
                                        <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.05} />
                                    </linearGradient>
                                </defs>
                                <XAxis
                                    dataKey="time"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fontSize: 12, fill: '#64748B' }}
                                    dy={10}
                                />
                                <YAxis hide domain={['dataMin - 2', 'dataMax + 2']} />
                                <Tooltip content={<CustomTooltip />} />
                                <Area
                                    type="monotone"
                                    dataKey={displayMode === 'precipitation' ? 'pop' : 'temp'}
                                    stroke={displayMode === 'precipitation' ? '#06B6D4' : '#3B82F6'}
                                    strokeWidth={2}
                                    fill={displayMode === 'precipitation' ? 'url(#precipGradient)' : 'url(#tempGradient)'}
                                    dot={false}
                                    activeDot={{ r: 4, fill: displayMode === 'precipitation' ? '#06B6D4' : '#3B82F6' }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Bottom Row - shows opposite of chart */}
                    <div className="hourly-precipitation">
                        {chartData.map((hour, index) => (
                            <div key={index} className="hour-pop-item">
                                <span className="hour-pop">
                                    {displayMode === 'precipitation' ? `${hour.temp}°` : `${hour.pop}%`}
                                </span>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default HourlyForecast;
