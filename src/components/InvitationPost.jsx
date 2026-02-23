import { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, Users } from 'lucide-react';
import InvitationCard from './InvitationCard';
import { horoscopes } from '../data/mockData';

export default function InvitationPost({ invitation, user }) {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(0);
    const [saved, setSaved] = useState(false);
    const [showComments, setShowComments] = useState(false);

    const handleLike = () => {
        setLiked(!liked);
        setLikeCount(prev => liked ? prev - 1 : prev + 1);
    };

    if (!invitation) return null;

    return (
        <div className="post-card glass-card animate-fade-in" style={{ marginBottom: '32px' }}>
            <div className="post-header">
                <div className="post-author">
                    <div className="post-avatar-wrapper">
                        <img src={user?.avatar} alt={user?.name} className="post-avatar" />
                        <span className="post-zodiac-badge">{horoscopes[user?.zodiac]?.symbol || '♌'}</span>
                    </div>
                    <div className="post-author-info">
                        <h4 className="post-author-name">{user?.name}</h4>
                        <span className="post-meta">
                            {user?.zodiac || 'Leo'} • {invitation.sentAt ? new Date(invitation.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
                        </span>
                    </div>
                </div>
                <div className="post-badge" style={{ background: 'var(--accent-purple)', color: 'white', padding: '4px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '600' }}>
                    Invitation
                </div>
            </div>

            <p className="post-content">I'm so excited to announce our upcoming wedding! Here is the official invitation. 💍✨</p>

            <div className="post-image-wrapper" style={{ boxShadow: 'inset 0 0 0 1px var(--border-subtle)', background: 'rgba(0,0,0,0.05)' }}>
                <InvitationCard
                    template={invitation.template}
                    details={invitation.details}
                />
            </div>

            <div className="post-stats">
                <span>{likeCount} likes</span>
                <span>0 comments • 0 shares</span>
            </div>

            <div className="post-actions">
                <button className={`post-action-btn ${liked ? 'liked' : ''}`} onClick={handleLike}>
                    <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
                    <span>Like</span>
                </button>
                <button className="post-action-btn" onClick={() => setShowComments(!showComments)}>
                    <MessageCircle size={20} />
                    <span>Comment</span>
                </button>
                <button className="post-action-btn">
                    <Share2 size={20} />
                    <span>Share</span>
                </button>
                <button className={`post-action-btn ${saved ? 'saved' : ''}`} onClick={() => setSaved(!saved)}>
                    <Bookmark size={20} fill={saved ? 'currentColor' : 'none'} />
                </button>
            </div>

            {showComments && (
                <div className="post-comments">
                    <div className="post-comment">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" alt="Priya" className="comment-avatar" />
                        <div className="comment-body">
                            <span className="comment-author">Priya Sharma</span>
                            <span className="comment-text">This is so beautiful! Congratulations you guys! ❤️</span>
                            <span className="comment-time">Just now</span>
                        </div>
                    </div>
                    <div className="comment-input-wrapper">
                        <input type="text" placeholder="Write a comment..." className="comment-input" />
                        <button className="btn-primary comment-send">Post</button>
                    </div>
                </div>
            )}

            <div className="invitation-feed-meta" style={{ marginTop: '16px', padding: '12px', fontSize: '0.85rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users size={16} />
                <span>Shared with: <strong>{Object.entries(invitation.selectedCircles).filter(([, v]) => v).map(([k]) => k).join(', ')}</strong></span>
            </div>
        </div>
    );
}
