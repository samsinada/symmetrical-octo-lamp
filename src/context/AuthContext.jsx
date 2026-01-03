/**
 * Authentication Context
 * 
 * Provides authentication state and functions throughout the app.
 * Uses localStorage for demo persistence.
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Demo users for testing
const DEMO_USERS = [
    { id: 1, name: 'Demo User', email: 'demo@weather.com', password: 'demo123' },
];

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check for existing session on mount
    useEffect(() => {
        const savedUser = localStorage.getItem('weather_user');
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (e) {
                localStorage.removeItem('weather_user');
            }
        }
        setLoading(false);
    }, []);

    /**
     * Login with email and password
     * @param {string} email 
     * @param {string} password 
     * @returns {Object} Result with success status and message
     */
    const login = async (email, password) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Check demo users
        const foundUser = DEMO_USERS.find(
            u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (foundUser) {
            const userData = { id: foundUser.id, name: foundUser.name, email: foundUser.email };
            setUser(userData);
            localStorage.setItem('weather_user', JSON.stringify(userData));
            return { success: true, message: 'Login successful!' };
        }

        // Check localStorage for registered users
        const registeredUsers = JSON.parse(localStorage.getItem('weather_registered_users') || '[]');
        const registeredUser = registeredUsers.find(
            u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (registeredUser) {
            const userData = { id: registeredUser.id, name: registeredUser.name, email: registeredUser.email };
            setUser(userData);
            localStorage.setItem('weather_user', JSON.stringify(userData));
            return { success: true, message: 'Login successful!' };
        }

        return { success: false, message: 'Invalid email or password' };
    };

    /**
     * Register a new user
     * @param {string} name 
     * @param {string} email 
     * @param {string} password 
     * @returns {Object} Result with success status and message
     */
    const signup = async (name, email, password) => {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Check if email already exists
        const registeredUsers = JSON.parse(localStorage.getItem('weather_registered_users') || '[]');
        const existingUser = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (existingUser || DEMO_USERS.find(u => u.email.toLowerCase() === email.toLowerCase())) {
            return { success: false, message: 'Email already registered' };
        }

        // Create new user
        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
        };

        registeredUsers.push(newUser);
        localStorage.setItem('weather_registered_users', JSON.stringify(registeredUsers));

        // Auto login after signup
        const userData = { id: newUser.id, name: newUser.name, email: newUser.email };
        setUser(userData);
        localStorage.setItem('weather_user', JSON.stringify(userData));

        return { success: true, message: 'Account created successfully!' };
    };

    /**
     * Logout current user
     */
    const logout = () => {
        setUser(null);
        localStorage.removeItem('weather_user');
    };

    /**
     * Update user profile
     * @param {Object} updates 
     */
    const updateProfile = (updates) => {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('weather_user', JSON.stringify(updatedUser));
    };

    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateProfile,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

/**
 * Custom hook to use auth context
 */
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
