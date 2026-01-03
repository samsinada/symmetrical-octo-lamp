/**
 * Hero Page - Landing Page
 * 
 * Beautiful landing page with:
 * - Animated hero section
 * - Feature highlights
 * - Call-to-action buttons
 */

import React from 'react';
import { Link } from 'react-router-dom';
import {
    Cloud,
    Sun,
    Droplets,
    Wind,
    MapPin,
    Bell,
    ArrowRight,
    Github
} from 'lucide-react';
import './HeroPage.css';

const HeroPage = () => {
    const features = [
        {
            icon: <Sun size={32} />,
            title: 'Real-time Weather',
            description: 'Get accurate, up-to-date weather information for any location worldwide.',
        },
        {
            icon: <MapPin size={32} />,
            title: 'City Search',
            description: 'Search for any city with smart autocomplete suggestions.',
        },
        {
            icon: <Droplets size={32} />,
            title: 'Detailed Forecasts',
            description: 'View hourly and weekly forecasts with precipitation chances.',
        },
        {
            icon: <Bell size={32} />,
            title: 'Weather Alerts',
            description: 'Stay informed about severe weather conditions in your area.',
        },
    ];

    return (
        <div className="hero-page">
            {/* Navigation */}
            <nav className="hero-nav">
                <div className="nav-brand">
                    <Cloud className="brand-icon" />
                    <span className="brand-text">WeatherDash</span>
                </div>
                <div className="nav-links">
                    <a href="#features" className="nav-link">Features</a>
                    <a href="#about" className="nav-link">About</a>
                    <Link to="/login" className="nav-link login-link">Login</Link>
                    <Link to="/signup" className="btn btn-primary">
                        Get Started
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="hero-badge">
                        <Sun size={14} />
                        <span>Weather at your fingertips</span>
                    </div>
                    <h1 className="hero-title">
                        Your Personal
                        <span className="gradient-text"> Weather </span>
                        Dashboard
                    </h1>
                    <p className="hero-subtitle">
                        Experience weather forecasting like never before. Beautiful, accurate,
                        and always up-to-date weather information for any location worldwide.
                    </p>
                    <div className="hero-cta">
                        <Link to="/signup" className="btn btn-primary btn-lg">
                            Start for Free
                            <ArrowRight size={18} />
                        </Link>
                        <Link to="/login" className="btn btn-secondary btn-lg">
                            Sign In
                        </Link>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-value">200K+</span>
                            <span className="stat-label">Cities</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat">
                            <span className="stat-value">99.9%</span>
                            <span className="stat-label">Accuracy</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat">
                            <span className="stat-value">24/7</span>
                            <span className="stat-label">Updates</span>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="weather-card-preview">
                        <div className="preview-header">
                            <div className="preview-location">
                                <MapPin size={14} />
                                <span>New York, USA</span>
                            </div>
                            <span className="preview-date">Today</span>
                        </div>
                        <div className="preview-temp">
                            <span className="temp-number">27</span>
                            <span className="temp-unit">°C</span>
                        </div>
                        <div className="preview-condition">
                            <Sun className="condition-icon" />
                            <span>Sunny</span>
                        </div>
                        <div className="preview-details">
                            <div className="detail">
                                <Wind size={16} />
                                <span>8 km/h</span>
                            </div>
                            <div className="detail">
                                <Droplets size={16} />
                                <span>42%</span>
                            </div>
                        </div>
                    </div>
                    {/* Floating elements */}
                    <div className="floating-element cloud-1">
                        <Cloud size={48} />
                    </div>
                    <div className="floating-element sun-1">
                        <Sun size={64} />
                    </div>
                    <div className="floating-element cloud-2">
                        <Cloud size={36} />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="features-section">
                <div className="section-header">
                    <h2 className="section-title">Everything You Need</h2>
                    <p className="section-subtitle">
                        Powerful features to keep you informed about the weather
                    </p>
                </div>
                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="cta-content">
                    <h2 className="cta-title">Ready to check the weather?</h2>
                    <p className="cta-subtitle">
                        Join thousands of users who trust WeatherDash for their daily forecasts.
                    </p>
                    <Link to="/signup" className="btn btn-white btn-lg">
                        Get Started Now
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="hero-footer">
                <div className="footer-content">
                    <div className="footer-brand">
                        <Cloud className="brand-icon" />
                        <span>WeatherDash</span>
                    </div>
                    <p className="footer-text">
                        Made with ❤️ for open source
                    </p>
                    <a
                        href="https://github.com/samsinada/symmetrical-octo-lamp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-link"
                    >
                        <Github size={20} />
                        <span>View on GitHub</span>
                    </a>
                </div>
            </footer>
        </div>
    );
};

export default HeroPage;
