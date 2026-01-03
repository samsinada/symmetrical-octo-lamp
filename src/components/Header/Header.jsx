/**
 * Header Component
 * 
 * Top section with:
 * - Welcome message
 * - Search bar with autocomplete
 * - Settings and dark mode toggle
 * - Profile dropdown
 */

import React, { useState } from 'react';
import { MoreHorizontal, Moon, Sun } from 'lucide-react';
import SearchBar from '../SearchBar/SearchBar';
import ProfileDropdown from '../ProfileDropdown/ProfileDropdown';
import SettingsDropdown from '../SettingsDropdown/SettingsDropdown';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const Header = ({
    onCitySelect,
    isDarkMode,
    onToggleDarkMode
}) => {
    const { user } = useAuth();
    const [showProfile, setShowProfile] = useState(false);
    const [showSettings, setShowSettings] = useState(false);

    const getUserName = () => {
        if (user?.name) {
            return user.name.split(' ')[0]; // First name only
        }
        return '';
    };

    return (
        <header className="header">
            <div className="header-left">
                <div className="welcome-section">
                    <h1 className="welcome-title">
                        Welcome back{getUserName() ? ` ${getUserName()}` : ''}!
                    </h1>
                    <p className="welcome-subtitle">Check out today's weather information</p>
                </div>
            </div>

            <div className="header-right">
                <SearchBar onCitySelect={onCitySelect} />

                <button
                    className="header-btn theme-toggle"
                    onClick={onToggleDarkMode}
                    aria-label="Toggle dark mode"
                >
                    {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                <div className="dropdown-wrapper">
                    <button
                        className="header-btn"
                        aria-label="More options"
                        onClick={() => setShowSettings(!showSettings)}
                    >
                        <MoreHorizontal size={18} />
                    </button>
                    <SettingsDropdown
                        isOpen={showSettings}
                        onClose={() => setShowSettings(false)}
                    />
                </div>

                <div className="dropdown-wrapper">
                    <div
                        className="user-avatar"
                        onClick={() => setShowProfile(!showProfile)}
                    >
                        <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || 'user'}`}
                            alt="User avatar"
                        />
                    </div>
                    <ProfileDropdown
                        isOpen={showProfile}
                        onClose={() => setShowProfile(false)}
                    />
                </div>
            </div>
        </header>
    );
};

export default Header;
