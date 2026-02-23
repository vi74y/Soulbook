import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import StoryBar from '../components/StoryBar';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import InvitationPost from '../components/InvitationPost';
import { posts, stories, horoscopes } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import './Feed.css';

export default function Feed() {
    const { user } = useAuth();
    const userHoroscope = horoscopes[user?.zodiac] || horoscopes.Leo;
    const [savedInvitations, setSavedInvitations] = useState([]);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('sent_invitations') || '[]');
        setSavedInvitations(saved);
    }, []);

    return (
        <div className="feed-layout">
            <div className="feed-main">
                {savedInvitations.map(invitation => (
                    <InvitationPost
                        key={invitation.id}
                        invitation={invitation}
                        user={user}
                    />
                ))}

                <StoryBar stories={stories} />
                <CreatePost />
                {posts.map(post => (
                    <PostCard key={post.id} post={post} />
                ))}
            </div>
            <div className="feed-sidebar">
                <div className="feed-widget glass-card">
                    <h3 className="feed-widget-title gradient-text">💍 Marriage Horoscope</h3>
                    <div className="feed-widget-zodiac">
                        <span className="feed-widget-sign">{user?.zodiac}</span>
                    </div>
                    <p className="feed-widget-text">{userHoroscope.daily}</p>
                </div>
                <div className="feed-widget glass-card">
                    <h3 className="feed-widget-title">🔥 Trending</h3>
                    <div className="trending-list">
                        <div className="trending-item">
                            <span className="trending-tag">#WeddingSeason2026</span>
                            <span className="trending-count">12.4k posts</span>
                        </div>
                        <div className="trending-item">
                            <span className="trending-tag">#KundliMatching</span>
                            <span className="trending-count">8.1k posts</span>
                        </div>
                        <div className="trending-item">
                            <span className="trending-tag">#ZodiacSoulmate</span>
                            <span className="trending-count">5.6k posts</span>
                        </div>
                        <div className="trending-item">
                            <span className="trending-tag">#AstroWedding</span>
                            <span className="trending-count">4.2k posts</span>
                        </div>
                        <div className="trending-item">
                            <span className="trending-tag">#MehendiCeremony</span>
                            <span className="trending-count">3.8k posts</span>
                        </div>
                        <div className="trending-item">
                            <span className="trending-tag">#SangeetNight</span>
                            <span className="trending-count">2.9k posts</span>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}
