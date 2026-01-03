/**
 * Add City Modal
 * 
 * Modal for managing saved cities.
 */

import React, { useState, useEffect, useRef } from 'react';
import { X, Search, MapPin, Star, StarOff, Trash2 } from 'lucide-react';
import { searchCities } from '../../services/weatherService';
import { useSettings } from '../../context/SettingsContext';
import './AddCityModal.css';

const AddCityModal = ({ isOpen, onClose, onCitySelect }) => {
    const { savedCities, addCity, removeCity, defaultCity, setDefaultCity } = useSettings();
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const inputRef = useRef(null);

    // Focus input when modal opens
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
        }
    }, [isOpen]);

    // Search for cities
    useEffect(() => {
        const searchTimeout = setTimeout(async () => {
            if (searchQuery.length >= 2) {
                setLoading(true);
                const results = await searchCities(searchQuery);
                setSearchResults(results);
                setLoading(false);
            } else {
                setSearchResults([]);
            }
        }, 300);

        return () => clearTimeout(searchTimeout);
    }, [searchQuery]);

    // Handle adding a city
    const handleAddCity = (city) => {
        const cityData = {
            name: city.name,
            state: city.state,
            country: city.country,
            lat: city.lat,
            lon: city.lon,
        };
        addCity(cityData);
        setSearchQuery('');
        setSearchResults([]);
    };

    // Handle selecting a city
    const handleSelectCity = (city) => {
        onCitySelect?.(city);
        onClose();
    };

    // Check if city is saved
    const isCitySaved = (city) => {
        return savedCities.some(c => c.lat === city.lat && c.lon === city.lon);
    };

    // Check if city is default
    const isDefault = (city) => {
        return defaultCity?.lat === city.lat && defaultCity?.lon === city.lon;
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">Manage Cities</h2>
                    <button className="modal-close" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <div className="modal-body">
                    {/* Search Section */}
                    <div className="search-section">
                        <div className="modal-search">
                            <Search size={18} className="search-icon" />
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Search for a city..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="modal-input"
                            />
                        </div>

                        {/* Search Results */}
                        {searchResults.length > 0 && (
                            <div className="search-results">
                                {searchResults.map((city, index) => (
                                    <div key={`${city.lat}-${city.lon}-${index}`} className="result-item">
                                        <div className="result-info">
                                            <MapPin size={16} />
                                            <span>
                                                {city.name}
                                                {city.state && `, ${city.state}`}
                                                {city.country && `, ${city.country}`}
                                            </span>
                                        </div>
                                        <div className="result-actions">
                                            {isCitySaved(city) ? (
                                                <span className="saved-badge">Saved</span>
                                            ) : (
                                                <button
                                                    className="add-btn"
                                                    onClick={() => handleAddCity(city)}
                                                >
                                                    Add
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {loading && (
                            <div className="search-loading">
                                <div className="loading-spinner" />
                                <span>Searching...</span>
                            </div>
                        )}
                    </div>

                    {/* Saved Cities */}
                    <div className="saved-section">
                        <h3 className="section-label">Saved Cities</h3>
                        {savedCities.length === 0 ? (
                            <div className="empty-state">
                                <MapPin size={24} />
                                <p>No saved cities yet</p>
                                <span>Search for a city above to add it to your list</span>
                            </div>
                        ) : (
                            <div className="saved-cities-list">
                                {savedCities.map((city, index) => (
                                    <div key={`${city.lat}-${city.lon}-${index}`} className="saved-city-item">
                                        <div
                                            className="city-info"
                                            onClick={() => handleSelectCity(city)}
                                        >
                                            <MapPin size={16} />
                                            <span className="city-name">
                                                {city.name}
                                                {city.country && `, ${city.country}`}
                                            </span>
                                            {isDefault(city) && (
                                                <span className="default-badge">Default</span>
                                            )}
                                        </div>
                                        <div className="city-actions">
                                            <button
                                                className="action-btn"
                                                onClick={() => setDefaultCity(city)}
                                                title={isDefault(city) ? 'Default city' : 'Set as default'}
                                            >
                                                {isDefault(city) ? (
                                                    <Star size={16} fill="currentColor" />
                                                ) : (
                                                    <StarOff size={16} />
                                                )}
                                            </button>
                                            <button
                                                className="action-btn delete"
                                                onClick={() => removeCity(city)}
                                                title="Remove city"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddCityModal;
