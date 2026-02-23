import { NavLink, useLocation } from 'react-router-dom';
import { Home, Compass, Sun, MessageCircle, User, Settings, LogOut, Star, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { zodiacSigns } from '../data/mockData';
import './Sidebar.css';

export default function Sidebar({ isOpen, onClose }) {
    const { user, logout } = useAuth();
    const location = useLocation();

    const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
    if (isAuthPage) return null;

    const userZodiac = zodiacSigns.find(z => z.name === user?.zodiac);

    const navItems = [
        { path: '/', icon: Home, label: 'Feed' },
        { path: '/discover', icon: Compass, label: 'Discover' },
        { path: '/horoscope', icon: Sun, label: 'Horoscope' },
        { path: '/messages', icon: MessageCircle, label: 'Messages' },
        { path: '/invitation-studio', icon: Mail, label: 'Create invitation' },
        { path: '/profile', icon: User, label: 'Profile' },
    ];

    return (
        <>
            <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />
            <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
                <div className="sidebar-user-card glass-card">
                    <img src={user?.avatar} alt={user?.name} className="sidebar-user-avatar" />
                    <div className="sidebar-user-info">
                        <h4 className="sidebar-user-name">{user?.name}</h4>
                        <span className="sidebar-user-zodiac">
                            {userZodiac?.symbol} {user?.zodiac}
                            <span className="sidebar-element-badge">{userZodiac?.element}</span>
                        </span>
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {navItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
                            onClick={onClose}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-divider" />

                <div className="sidebar-zodiac-quick">
                    <h5 className="sidebar-section-title">
                        <Star size={14} />
                        Quick Compatibility
                    </h5>
                    <div className="sidebar-zodiac-grid">
                        {zodiacSigns.slice(0, 6).map(z => (
                            <span key={z.name} className="sidebar-zodiac-chip" title={z.name}>
                                {z.symbol}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="sidebar-footer">
                    <button className="sidebar-nav-item sidebar-logout" onClick={logout}>
                        <LogOut size={20} />
                        <span>Log Out</span>
                    </button>
                </div>
            </aside>
        </>
    );
}
