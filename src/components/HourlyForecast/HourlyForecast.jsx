/**
 * HourlyForecast Component
 * 
 * Area chart showing:
 * - Hourly temperature
 * - Weather icons
 * - Precipitation percentages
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
import { ChevronDown, ChevronRight } from 'lucide-react';
import { formatTime, formatTemp } from '../../services/weatherService';
import './HourlyForecast.css';

const HourlyForecast = ({ hourlyData = [], onNextDays }) => {
    const [displayMode, setDisplayMode] = useState('precipitation'); // 'precipitation' or 'temperature'

    // Process hourly data for chart
    const chartData = hourlyData.slice(0, 12).map((hour, index) => ({
        time: index === 0 ? 'Now' : formatTime(hour.dt, 'hour'),
        temp: Math.round(hour.temp),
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

    // Custom tooltip
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="chart-tooltip">
                    <div className="tooltip-temp">{data.temp}°C</div>
                    <div className="tooltip-pop">{data.pop}% rain</div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="hourly-forecast card">
            <div className="forecast-header">
                <h3 className="forecast-title">Upcoming hours</h3>
                <div className="forecast-controls">
                    <button className="mode-dropdown">
                        <span>
                            {displayMode === 'precipitation' ? 'Rain precipitation' : 'Temperature'}
                        </span>
                        <ChevronDown size={16} />
                    </button>
                    <button className="next-days-btn" onClick={onNextDays}>
                        <span>Next days</span>
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>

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
                            dataKey="pop"
                            stroke="#3B82F6"
                            strokeWidth={2}
                            fill="url(#tempGradient)"
                            dot={false}
                            activeDot={{ r: 4, fill: '#3B82F6' }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* Precipitation Row */}
            <div className="hourly-precipitation">
                {chartData.map((hour, index) => (
                    <div key={index} className="hour-pop-item">
                        <span className="hour-pop">{hour.pop}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HourlyForecast;
