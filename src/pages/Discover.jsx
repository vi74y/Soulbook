import { useState } from 'react';
import { Heart, X, Star, Sparkles, Filter, MapPin, GraduationCap, Briefcase, Users, Send } from 'lucide-react';
import { users, matchSuggestions, getUserById, zodiacSigns, compatibilityMatrix } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Discover.css';

export default function Discover() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [currentIdx, setCurrentIdx] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const [chatPopupUser, setChatPopupUser] = useState(null);
    const [chatMessage, setChatMessage] = useState('');

    const matches = matchSuggestions.map(m => ({
        ...m,
        user: getUserById(m.withUserId || m.userId),
    })).filter(m => m.user);

    const suggestedUsers = users.filter(u => u.username !== user?.username).slice(0, 5);

    return (
        <div className="discover-page page-container">
            <div className="discover-header">
                <h2 className="discover-title gradient-text">
                    <Sparkles size={24} /> Discover Soulmates
                </h2>
                <button className="btn-secondary" onClick={() => setShowFilters(!showFilters)}>
                    <Filter size={16} /> Filters
                </button>
            </div>

            {showFilters && (
                <div className="discover-filters glass-card animate-fade-in">
                    <div className="filter-group">
                        <label>Zodiac Sign</label>
                        <select className="filter-select">
                            <option value="">All Signs</option>
                            {zodiacSigns.map(z => <option key={z.name} value={z.name}>{z.symbol} {z.name}</option>)}
                        </select>
                    </div>
                    <div className="filter-group">
                        <label>Age Range</label>
                        <div className="filter-range">
                            <input type="number" placeholder="18" className="filter-input" min="18" max="60" />
                            <span>to</span>
                            <input type="number" placeholder="35" className="filter-input" min="18" max="60" />
                        </div>
                    </div>
                    <div className="filter-group">
                        <label>Education</label>
                        <select className="filter-select">
                            <option value="">Any</option>
                            <option>Engineering</option>
                            <option>Medical</option>
                            <option>MBA</option>
                            <option>Arts</option>
                            <option>Design</option>
                        </select>
                    </div>
                    <div className="filter-group">
                        <label>Location</label>
                        <input type="text" placeholder="Any city..." className="filter-input" />
                    </div>
                </div>
            )}

            <div className="discover-layout">
                {/* Main Feed Container */}
                <div className="discover-feed-container">
                    <div className="discover-content vertical-feed">
                        {matches.map(({ user: matchUser, ...matchStats }) => {
                            const zodiac = zodiacSigns.find(z => z.name === matchUser.zodiac);
                            return (
                                <div key={matchUser.id} className="discover-card glass-card glow-border">
                                    <div className="discover-card-image">
                                        <img src={matchUser.avatar} alt={matchUser.name} />
                                        <div className="discover-card-overlay">
                                            <div className="discover-compat-ring">
                                                <svg viewBox="0 0 100 100" className="compat-svg">
                                                    <circle cx="50" cy="50" r="42" className="compat-bg" />
                                                    <circle
                                                        cx="50" cy="50" r="42"
                                                        className="compat-fill"
                                                        style={{
                                                            strokeDasharray: `${2 * Math.PI * 42}`,
                                                            strokeDashoffset: `${2 * Math.PI * 42 * (1 - matchStats.compatibilityScore / 100)}`,
                                                        }}
                                                    />
                                                </svg>
                                                <span className="compat-score">{matchStats.compatibilityScore}%</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="discover-card-info">
                                        <div className="discover-card-top">
                                            <div>
                                                <h3 className="discover-card-name">
                                                    {matchUser.name}, {matchUser.age}
                                                </h3>
                                                <p className="discover-card-zodiac">
                                                    {zodiac?.symbol} {matchUser.zodiac} • {zodiac?.element}
                                                </p>
                                            </div>
                                            {matchUser.isOnline && <span className="online-dot" />}
                                        </div>

                                        <p className="discover-card-bio">{matchUser.bio}</p>

                                        <div className="discover-card-details">
                                            <span><MapPin size={14} /> {matchUser.location}</span>
                                            <span><Briefcase size={14} /> {matchUser.profession}</span>
                                            <span><GraduationCap size={14} /> {matchUser.education}</span>
                                        </div>

                                        {matchUser.relationshipStatus && (
                                            <div className="relationship-tag glass-card">
                                                {matchUser.relationshipStatus.emoji} {matchUser.relationshipStatus.label}
                                            </div>
                                        )}

                                        <div
                                            className="mutual-circle-section"
                                            onClick={() => setChatPopupUser(matchUser)}
                                        >
                                            <div className="mutual-avatars">
                                                {suggestedUsers.slice(0, 2).map((su, i) => (
                                                    <img key={i} src={su.avatar || `https://ui-avatars.com/api/?name=${su.name}`} alt="" className="mutual-avatar-img" />
                                                ))}
                                                <div className="mutual-avatar-more">+3</div>
                                            </div>
                                            <div className="mutual-text">
                                                <span><Users size={14} /> Known by <strong>{suggestedUsers[0]?.name.split(' ')[0]}</strong> + 3 others</span>
                                            </div>
                                        </div>

                                        <div className="discover-score-breakdown">
                                            <h4>Soulmate Score Breakdown</h4>
                                            <div className="score-bars">
                                                <div className="score-bar-item">
                                                    <span>Horoscope</span>
                                                    <div className="score-bar-track">
                                                        <div className="score-bar-fill purple" style={{ width: `${matchStats.horoscopeMatch}%` }} />
                                                    </div>
                                                    <span>{matchStats.horoscopeMatch}%</span>
                                                </div>
                                                <div className="score-bar-item">
                                                    <span>Lifestyle</span>
                                                    <div className="score-bar-track">
                                                        <div className="score-bar-fill pink" style={{ width: `${matchStats.lifestyleMatch}%` }} />
                                                    </div>
                                                    <span>{matchStats.lifestyleMatch}%</span>
                                                </div>
                                                <div className="score-bar-item">
                                                    <span>Cultural</span>
                                                    <div className="score-bar-track">
                                                        <div className="score-bar-fill gold" style={{ width: `${matchStats.culturalFit}%` }} />
                                                    </div>
                                                    <span>{matchStats.culturalFit}%</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="discover-interests">
                                            {matchUser.interests?.map((int, i) => (
                                                <span key={i} className="interest-tag">{int}</span>
                                            ))}
                                        </div>

                                        <div className="discover-actions inline-actions">
                                            <button
                                                className="btn-primary"
                                                style={{ width: '100%', gap: '8px' }}
                                                onClick={() => navigate('/horoscope', { state: { targetUser: matchUser } })}
                                            >
                                                <Sparkles size={18} /> Check Compatibility
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Sidebar for Suggested Profiles */}
                <div className="discover-sidebar">
                    <div className="suggested-profiles-card glass-card">
                        <h3 className="suggested-title">Suggested Matches</h3>
                        <div className="suggested-list">
                            {suggestedUsers.map(su => (
                                <div key={su.id} className="suggested-item">
                                    <img src={su.avatar || `https://ui-avatars.com/api/?name=${su.name}&background=6366f1&color=fff`} alt={su.name} className="suggested-avatar" />
                                    <div className="suggested-info">
                                        <div className="suggested-name">{su.name}</div>
                                        <div className="suggested-details">
                                            {su.zodiac} • {su.age} yrs
                                        </div>
                                    </div>
                                    <button
                                        className="btn-icon-small"
                                        title="View Profile"
                                        onClick={() => navigate('/horoscope', { state: { targetUser: su } })}
                                    >
                                        <Sparkles size={14} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Popup Modal */}
            {chatPopupUser && (
                <div className="chat-popup-overlay" onClick={() => setChatPopupUser(null)}>
                    <div className="chat-popup-content glass-card animate-slide-up" onClick={e => e.stopPropagation()}>
                        <div className="chat-popup-header">
                            <div className="chat-popup-user">
                                <img src={chatPopupUser.avatar} alt="" />
                                <div>
                                    <h4>{chatPopupUser.name}</h4>
                                    <span>Online</span>
                                </div>
                            </div>
                            <button className="btn-icon-small" onClick={() => setChatPopupUser(null)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="chat-popup-body">
                            <div className="chat-popup-mutuals">
                                <Users size={16} /> You both know {suggestedUsers[0]?.name.split(' ')[0]} and 3 others.
                            </div>
                            <div className="chat-message received">
                                Hi there! I see we have some mutual friends in our circle 😊
                            </div>
                        </div>
                        <div className="chat-popup-footer">
                            <input
                                type="text"
                                placeholder="Type a message..."
                                value={chatMessage}
                                onChange={(e) => setChatMessage(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        setChatMessage('');
                                        setTimeout(() => setChatPopupUser(null), 1000);
                                    }
                                }}
                            />
                            <button className="chat-send-btn" onClick={() => {
                                setChatMessage('');
                                setTimeout(() => setChatPopupUser(null), 1000);
                            }}>
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
