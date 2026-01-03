/**
 * Profile Dropdown Component
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, LogOut, HelpCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './ProfileDropdown.css';

const ProfileDropdown = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        onClose();
        navigate('/');
    };

    if (!isOpen) return null;

    return (
        <>
            <div className="dropdown-backdrop" onClick={onClose} />
            <div className="dropdown-container profile-dropdown">
                <div className="dropdown-header">
                    <div className="profile-avatar">
                        <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || 'user'}`}
                            alt="Avatar"
                        />
                    </div>
                    <div className="profile-info">
                        <span className="profile-name">{user?.name || 'User'}</span>
                        <span className="profile-email">{user?.email || 'user@example.com'}</span>
                    </div>
                </div>

                <div className="dropdown-divider" />

                <div className="dropdown-menu">
                    <button className="dropdown-item">
                        <User size={16} />
                        <span>My Profile</span>
                    </button>
                    <button className="dropdown-item">
                        <Settings size={16} />
                        <span>Settings</span>
                    </button>
                    <button className="dropdown-item">
                        <HelpCircle size={16} />
                        <span>Help & Support</span>
                    </button>
                </div>

                <div className="dropdown-divider" />

                <div className="dropdown-menu">
                    <button className="dropdown-item logout" onClick={handleLogout}>
                        <LogOut size={16} />
                        <span>Sign Out</span>
                    </button>
                </div>
            </div>
        </>
    );
};

export default ProfileDropdown;
