/**
 * useCitySearch Hook - City Search with Debouncing
 * 
 * Custom hook for city search functionality with auto-suggestions.
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { searchCities } from '../services/weatherService';

/**
 * Custom hook for city search with debouncing
 * @param {number} debounceMs - Debounce delay in milliseconds
 * @returns {Object} Search state and handlers
 */
export const useCitySearch = (debounceMs = 300) => {
    const [query, setQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const debounceRef = useRef(null);

    /**
     * Handle search query change with debouncing
     */
    const handleSearch = useCallback((searchQuery) => {
        setQuery(searchQuery);

        // Clear previous timeout
        if (debounceRef.current) {
            clearTimeout(debounceRef.current);
        }

        if (!searchQuery || searchQuery.length < 2) {
            setSuggestions([]);
            setIsOpen(false);
            return;
        }

        // Set new debounced search
        debounceRef.current = setTimeout(async () => {
            setLoading(true);
            try {
                const results = await searchCities(searchQuery);
                setSuggestions(results);
                setIsOpen(true); // Always open dropdown to show results or "no results"
            } catch (err) {
                setSuggestions([]);
                setIsOpen(true);
            } finally {
                setLoading(false);
            }
        }, debounceMs);
    }, [debounceMs]);

    /**
     * Clear search
     */
    const clearSearch = useCallback(() => {
        setQuery('');
        setSuggestions([]);
        setIsOpen(false);
    }, []);

    /**
     * Close suggestions dropdown
     */
    const closeSuggestions = useCallback(() => {
        setIsOpen(false);
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
        };
    }, []);

    return {
        query,
        suggestions,
        loading,
        isOpen,
        handleSearch,
        clearSearch,
        closeSuggestions,
        setIsOpen,
    };
};

export default useCitySearch;
