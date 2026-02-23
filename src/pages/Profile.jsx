import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Briefcase, GraduationCap, Edit3, Users, Heart, Camera } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { posts, zodiacSigns } from '../data/mockData';
import PostCard from '../components/PostCard';
import './Profile.css';

export default function Profile() {
    const { user: authUser } = useAuth();
    const location = useLocation();
    const user = location.state?.targetUser || authUser;
    const isCurrentUser = authUser?.id === user?.id;

    const [activeTab, setActiveTab] = useState('posts');
    const zodiac = zodiacSigns.find(z => z.name === user?.zodiac);
    const userPosts = posts.filter(p => p.userId === user?.id);

    const tabs = ['posts', 'photos', 'videos', 'about'];

    return (
        <div className="profile-page page-container">
            <div className="profile-header glass-card">
                <div className="profile-cover">
                    <div className="profile-cover-gradient" />
                    <button className="profile-cover-edit btn-icon"><Camera size={16} /></button>
                </div>
                <div className="profile-info-section">
                    <div className="profile-avatar-area">
                        <div className="profile-avatar-ring">
                            <img src={user?.avatar} alt={user?.name} className="profile-page-avatar" />
                            <span className="profile-zodiac-overlay">{zodiac?.symbol}</span>
                        </div>
                    </div>
                    <div className="profile-details">
                        <div className="profile-name-row">
                            <h1 className="profile-name">{user?.name}</h1>
                            {isCurrentUser && (
                                <button className="btn-secondary profile-edit-btn">
                                    <Edit3 size={16} /> Edit Profile
                                </button>
                            )}
                        </div>
                        <p className="profile-bio">{user?.bio}</p>
                        <div className="profile-meta-row">
                            <span className="profile-meta-item">
                                <MapPin size={14} /> {user?.location}
                            </span>
                            <span className="profile-meta-item">
                                <Briefcase size={14} /> {user?.profession}
                            </span>
                            <span className="profile-meta-item">
                                <GraduationCap size={14} /> {user?.education}
                            </span>
                        </div>
                        <div className="profile-zodiac-bar">
                            <span className="profile-zodiac-tag sun">
                                ☀️ Sun: {user?.zodiac}
                            </span>
                            <span className="profile-zodiac-tag rising">
                                ⬆️ Rising: {user?.rising}
                            </span>
                            <span className="profile-zodiac-tag moon">
                                🌙 Moon: {user?.moon}
                            </span>
                        </div>
                        <div className="profile-stats-row">
                            <div className="profile-stat">
                                <strong>{user?.posts}</strong>
                                <span>Posts</span>
                            </div>
                            <div className="profile-stat">
                                <strong>{user?.followers?.toLocaleString()}</strong>
                                <span>Followers</span>
                            </div>
                            <div className="profile-stat">
                                <strong>{user?.following}</strong>
                                <span>Following</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="profile-tabs">
                {tabs.map(tab => (
                    <button
                        key={tab}
                        className={`profile-tab ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                ))}
            </div>

            <div className="profile-content">
                {activeTab === 'posts' && (
                    <div className="profile-posts">
                        {userPosts.length > 0 ? userPosts.map(post => (
                            <PostCard key={post.id} post={post} />
                        )) : (
                            <div className="profile-empty glass-card">
                                <Heart size={48} style={{ color: 'var(--text-muted)' }} />
                                <p>No posts yet. Share your cosmic journey!</p>
                            </div>
                        )}
                    </div>
                )}
                {activeTab === 'photos' && (
                    <div className="profile-gallery">
                        {[
                            'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=300&h=300&fit=crop',
                            'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=300&h=300&fit=crop',
                            'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&h=300&fit=crop',
                            'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=300&fit=crop',
                            'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300&h=300&fit=crop',
                            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
                        ].map((img, idx) => (
                            <div key={idx} className="gallery-item">
                                <img src={img} alt={`Photo ${idx + 1}`} />
                            </div>
                        ))}
                    </div>
                )}
                {activeTab === 'videos' && (
                    <div className="profile-empty glass-card">
                        <Camera size={48} style={{ color: 'var(--text-muted)' }} />
                        <p>No videos yet</p>
                    </div>
                )}
                {activeTab === 'about' && (
                    <div className="profile-about glass-card">
                        <h3>About {user?.name}</h3>
                        <div className="about-grid">
                            <div className="about-item">
                                <span className="about-label">Full Name</span>
                                <span className="about-value">{user?.name}</span>
                            </div>
                            <div className="about-item">
                                <span className="about-label">Location</span>
                                <span className="about-value">{user?.location}</span>
                            </div>
                            <div className="about-item">
                                <span className="about-label">Education</span>
                                <span className="about-value">{user?.education}</span>
                            </div>
                            <div className="about-item">
                                <span className="about-label">Profession</span>
                                <span className="about-value">{user?.profession}</span>
                            </div>
                            <div className="about-item">
                                <span className="about-label">Zodiac</span>
                                <span className="about-value">{zodiac?.symbol} {user?.zodiac} ({zodiac?.element})</span>
                            </div>
                            <div className="about-item">
                                <span className="about-label">Interests</span>
                                <span className="about-value">{user?.interests?.join(', ')}</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
