import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Bell, MessageCircle, Menu, X, BookHeart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar({ onToggleSidebar, sidebarOpen }) {
    const { user } = useAuth();
    const [searchQuery, setSearchQuery] = useState('');
    const location = useLocation();

    const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
    if (isAuthPage) return null;

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <button className="navbar-menu-btn btn-icon" onClick={onToggleSidebar}>
                    {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
                <Link to="/" className="navbar-brand">
                    <div className="navbar-logo">
                        <BookHeart size={24} />
                    </div>
                    <span className="navbar-brand-text">
                        <span className="gradient-text">Soul</span>Book
                    </span>
                </Link>
            </div>

            <div className="navbar-center">
                <div className="navbar-search">
                    <Search size={18} className="navbar-search-icon" />
                    <input
                        type="text"
                        placeholder="Search people, posts, zodiac..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="navbar-right">
                <Link to="/messages" className="btn-icon navbar-action" title="Messages">
                    <MessageCircle size={20} />
                    <span className="navbar-badge">3</span>
                </Link>
                <button className="btn-icon navbar-action" title="Notifications">
                    <Bell size={20} />
                    <span className="navbar-badge">5</span>
                </button>
                <Link to="/profile" className="navbar-avatar-link">
                    <img
                        src={user?.avatar}
                        alt={user?.name}
                        className="navbar-avatar"
                    />
                    <span className="navbar-zodiac-badge">{
                        user?.zodiac === 'Leo' ? '♌' :
                            user?.zodiac === 'Aries' ? '♈' :
                                user?.zodiac === 'Pisces' ? '♓' : '⭐'
                    }</span>
                </Link>
            </div>
        </nav>
    );
}
