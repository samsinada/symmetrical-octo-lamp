/**
 * City Illustration Component
 * 
 * SVG-based city skyline with dynamic elements:
 * - Buildings silhouette
 * - Sun/Moon based on time
 * - Weather effects
 */

import React from 'react';
import './CityIllustration.css';

const CityIllustration = ({ weatherCondition = 'Clear', isDay = true }) => {
    // Sun/Moon position based on time
    const celestialBody = isDay ? (
        <circle
            className="sun"
            cx="220"
            cy="80"
            r="35"
            fill="#FCD34D"
        />
    ) : (
        <circle
            className="moon"
            cx="220"
            cy="80"
            r="30"
            fill="#F3F4F6"
        />
    );

    // Cloud elements
    const clouds = weatherCondition === 'Clouds' || weatherCondition === 'Rain' ? (
        <g className="clouds">
            <ellipse cx="100" cy="60" rx="25" ry="15" fill="rgba(255,255,255,0.8)" />
            <ellipse cx="120" cy="55" rx="30" ry="18" fill="rgba(255,255,255,0.9)" />
            <ellipse cx="140" cy="60" rx="25" ry="15" fill="rgba(255,255,255,0.8)" />

            <ellipse cx="200" cy="40" rx="20" ry="12" fill="rgba(255,255,255,0.7)" />
            <ellipse cx="220" cy="35" rx="25" ry="15" fill="rgba(255,255,255,0.8)" />
            <ellipse cx="240" cy="40" rx="20" ry="12" fill="rgba(255,255,255,0.7)" />
        </g>
    ) : null;

    // Rain drops
    const rain = weatherCondition === 'Rain' ? (
        <g className="rain-drops">
            {Array.from({ length: 15 }).map((_, i) => (
                <line
                    key={i}
                    className="rain-drop"
                    x1={50 + i * 18}
                    y1={80}
                    x2={45 + i * 18}
                    y2={95}
                    stroke="rgba(59, 130, 246, 0.6)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{ animationDelay: `${i * 0.1}s` }}
                />
            ))}
        </g>
    ) : null;

    return (
        <div className="city-illustration">
            <svg
                viewBox="0 0 300 220"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="city-svg"
            >
                {/* Sky gradient is handled by CSS background */}

                {/* Sun/Moon */}
                {celestialBody}

                {/* Clouds */}
                {clouds}

                {/* Rain */}
                {rain}

                {/* Buildings - Back Layer (darker) */}
                <g className="buildings-back">
                    {/* Tall building left */}
                    <rect x="20" y="100" width="35" height="120" fill="#94A3B8" rx="2" />
                    <rect x="25" y="110" width="6" height="8" fill="rgba(255,255,255,0.3)" />
                    <rect x="34" y="110" width="6" height="8" fill="rgba(255,255,255,0.3)" />
                    <rect x="43" y="110" width="6" height="8" fill="rgba(255,255,255,0.3)" />
                    <rect x="25" y="125" width="6" height="8" fill="rgba(255,255,255,0.3)" />
                    <rect x="34" y="125" width="6" height="8" fill="rgba(255,255,255,0.3)" />
                    <rect x="43" y="125" width="6" height="8" fill="rgba(255,255,255,0.3)" />

                    {/* Medium building */}
                    <rect x="60" y="130" width="30" height="90" fill="#9CA3AF" rx="2" />
                    <rect x="65" y="140" width="5" height="6" fill="rgba(255,255,255,0.3)" />
                    <rect x="73" y="140" width="5" height="6" fill="rgba(255,255,255,0.3)" />
                    <rect x="81" y="140" width="5" height="6" fill="rgba(255,255,255,0.3)" />

                    {/* Tall skyscraper */}
                    <rect x="95" y="60" width="45" height="160" fill="#64748B" rx="2" />
                    {/* Windows grid */}
                    {Array.from({ length: 12 }).map((_, row) => (
                        Array.from({ length: 4 }).map((_, col) => (
                            <rect
                                key={`${row}-${col}`}
                                x={100 + col * 10}
                                y={70 + row * 12}
                                width="6"
                                height="8"
                                fill="rgba(255,255,255,0.4)"
                                rx="1"
                            />
                        ))
                    ))}
                    {/* Antenna */}
                    <rect x="115" y="45" width="4" height="15" fill="#475569" />
                    <circle cx="117" cy="42" r="3" fill="#EF4444" className="antenna-light" />
                </g>

                {/* Buildings - Front Layer (lighter) */}
                <g className="buildings-front">
                    {/* Empire State style building */}
                    <rect x="150" y="80" width="50" height="140" fill="#CBD5E1" rx="2" />
                    <rect x="160" y="60" width="30" height="20" fill="#CBD5E1" rx="2" />
                    <rect x="170" y="45" width="10" height="15" fill="#CBD5E1" rx="1" />
                    <polygon points="175,30 180,45 170,45" fill="#94A3B8" />
                    {/* Windows */}
                    {Array.from({ length: 10 }).map((_, row) => (
                        Array.from({ length: 5 }).map((_, col) => (
                            <rect
                                key={`front-${row}-${col}`}
                                x={155 + col * 9}
                                y={90 + row * 12}
                                width="5"
                                height="8"
                                fill="rgba(59, 130, 246, 0.3)"
                                rx="1"
                            />
                        ))
                    ))}

                    {/* Right side buildings */}
                    <rect x="210" y="120" width="35" height="100" fill="#E2E8F0" rx="2" />
                    <rect x="215" y="130" width="6" height="8" fill="rgba(59, 130, 246, 0.2)" />
                    <rect x="224" y="130" width="6" height="8" fill="rgba(59, 130, 246, 0.2)" />
                    <rect x="233" y="130" width="6" height="8" fill="rgba(59, 130, 246, 0.2)" />

                    <rect x="250" y="140" width="40" height="80" fill="#F1F5F9" rx="2" />
                    <rect x="255" y="150" width="5" height="6" fill="rgba(59, 130, 246, 0.2)" />
                    <rect x="263" y="150" width="5" height="6" fill="rgba(59, 130, 246, 0.2)" />
                    <rect x="271" y="150" width="5" height="6" fill="rgba(59, 130, 246, 0.2)" />
                    <rect x="279" y="150" width="5" height="6" fill="rgba(59, 130, 246, 0.2)" />
                </g>

                {/* Ground */}
                <rect x="0" y="218" width="300" height="5" fill="rgba(148, 163, 184, 0.3)" />
            </svg>
        </div>
    );
};

export default CityIllustration;
