/**
 * SearchBar Component
 * 
 * City search with:
 * - Input field
 * - Auto-complete suggestions
 * - Use my location button
 */

import React, { useRef, useEffect, useState } from 'react';
import { Search, MapPin, Loader2, X, Navigation } from 'lucide-react';
import { useCitySearch } from '../../hooks/useCitySearch';
import { getCityByCoords } from '../../services/weatherService';
import './SearchBar.css';

const SearchBar = ({ onCitySelect }) => {
    const {
        query,
        suggestions,
        loading,
        isOpen,
        handleSearch,
        clearSearch,
        closeSuggestions,
        setIsOpen,
    } = useCitySearch();

    const [detectingLocation, setDetectingLocation] = useState(false);
    const [locationError, setLocationError] = useState('');
    const wrapperRef = useRef(null);
    const inputRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                closeSuggestions();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [closeSuggestions]);

    // Handle city selection
    const handleSelect = (city) => {
        onCitySelect?.({
            name: city.name,
            state: city.state,
            country: city.country,
            lat: city.lat,
            lon: city.lon,
        });
        clearSearch();
    };

    // Handle "Use my location" button
    const handleUseMyLocation = async () => {
        if (!navigator.geolocation) {
            setLocationError('Geolocation is not supported by your browser');
            return;
        }

        setDetectingLocation(true);
        setLocationError('');

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;
                    const cityInfo = await getCityByCoords(latitude, longitude);

                    if (cityInfo) {
                        onCitySelect?.({
                            name: cityInfo.name,
                            state: cityInfo.state,
                            country: cityInfo.country,
                            lat: latitude,
                            lon: longitude,
                        });
                    } else {
                        onCitySelect?.({
                            name: 'Current Location',
                            lat: latitude,
                            lon: longitude,
                        });
                    }
                } catch (err) {
                    setLocationError('Failed to detect location');
                } finally {
                    setDetectingLocation(false);
                    closeSuggestions();
                }
            },
            (err) => {
                setDetectingLocation(false);
                switch (err.code) {
                    case err.PERMISSION_DENIED:
                        setLocationError('Location permission denied');
                        break;
                    case err.POSITION_UNAVAILABLE:
                        setLocationError('Location unavailable');
                        break;
                    case err.TIMEOUT:
                        setLocationError('Location request timed out');
                        break;
                    default:
                        setLocationError('Failed to get location');
                }
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
        );
    };

    // Format location display
    const formatLocation = (city) => {
        const parts = [city.name];
        if (city.state) parts.push(city.state);
        if (city.country) parts.push(city.country);
        return parts.join(', ');
    };

    // Handle input focus to show dropdown
    const handleFocus = () => {
        if (query.length >= 2 && suggestions.length > 0) {
            setIsOpen(true);
        }
    };

    return (
        <div className="search-bar-wrapper" ref={wrapperRef}>
            <div className="search-input-container">
                <Search className="search-icon" size={18} />
                <input
                    ref={inputRef}
                    type="text"
                    className="search-input"
                    placeholder="Search for a city..."
                    value={query}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={handleFocus}
                    aria-label="Search for a city"
                    aria-autocomplete="list"
                    aria-expanded={isOpen}
                />
                {loading && <Loader2 className="search-loader" size={18} />}
                {query && !loading && (
                    <button
                        className="search-clear"
                        onClick={clearSearch}
                        aria-label="Clear search"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {/* Suggestions Dropdown */}
            {isOpen && (
                <div className="search-dropdown animate-slide-up">
                    {/* Use My Location */}
                    <button
                        className="use-location-btn"
                        onClick={handleUseMyLocation}
                        disabled={detectingLocation}
                    >
                        {detectingLocation ? (
                            <Loader2 size={16} className="spinning" />
                        ) : (
                            <Navigation size={16} />
                        )}
                        <span>
                            {detectingLocation ? 'Detecting location...' : 'Use my current location'}
                        </span>
                    </button>

                    {locationError && (
                        <div className="location-error">{locationError}</div>
                    )}

                    {suggestions.length > 0 ? (
                        <ul className="suggestions-list" role="listbox">
                            {suggestions.map((city, index) => (
                                <li
                                    key={`${city.lat}-${city.lon}-${index}`}
                                    className="suggestion-item"
                                    onClick={() => handleSelect(city)}
                                    role="option"
                                >
                                    <MapPin size={16} className="suggestion-icon" />
                                    <span className="suggestion-text">
                                        {formatLocation(city)}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    ) : query.length >= 2 ? (
                        <div className="no-results">
                            No cities found for "{query}". Try a different search.
                        </div>
                    ) : null}
                </div>
            )}

            {/* Show dropdown on focus with empty query */}
            {!isOpen && query.length === 0 && (
                <div
                    className="search-dropdown-trigger"
                    onClick={() => {
                        inputRef.current?.focus();
                        setIsOpen(true);
                    }}
                />
            )}
        </div>
    );
};

export default SearchBar;
