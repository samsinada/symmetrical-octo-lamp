/**
 * Settings Dropdown Component
 */

import React from 'react';
import { Bell, MapPin, Info, ExternalLink } from 'lucide-react';
import '../ProfileDropdown/ProfileDropdown.css';
import './SettingsDropdown.css';

const SettingsDropdown = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <>
            <div className="dropdown-backdrop" onClick={onClose} />
            <div className="dropdown-container settings-dropdown">
                <div className="dropdown-header">
                    <span className="dropdown-title">Settings</span>
                </div>

                <div className="dropdown-divider" />

                <div className="dropdown-menu">
                    <button className="dropdown-item">
                        <Bell size={16} />
                        <span>Notifications</span>
                        <div className="toggle-switch">
                            <input type="checkbox" id="notifications" defaultChecked />
                            <label htmlFor="notifications" />
                        </div>
                    </button>

                    <button className="dropdown-item">
                        <MapPin size={16} />
                        <span>Auto-detect location</span>
                        <div className="toggle-switch">
                            <input type="checkbox" id="location" />
                            <label htmlFor="location" />
                        </div>
                    </button>
                </div>

                <div className="dropdown-divider" />

                <div className="dropdown-menu">
                    <button className="dropdown-item">
                        <Info size={16} />
                        <span>About WeatherDash</span>
                    </button>

                    <a
                        href="https://github.com/samsinada/symmetrical-octo-lamp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="dropdown-item"
                    >
                        <ExternalLink size={16} />
                        <span>View on GitHub</span>
                    </a>
                </div>

                <div className="dropdown-footer">
                    <span>Version 1.0.0</span>
                </div>
            </div>
        </>
    );
};

export default SettingsDropdown;
