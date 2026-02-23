import { useState, useRef } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Eye } from 'lucide-react';
import { getUserById, zodiacSigns } from '../data/mockData';
import './PostCard.css';

export default function PostCard({ post }) {
    const [liked, setLiked] = useState(post.liked);
    const [likeCount, setLikeCount] = useState(post.likes);
    const [saved, setSaved] = useState(false);
    const [showComments, setShowComments] = useState(false);

    const author = getUserById(post.userId);
    const zodiac = zodiacSigns.find(z => z.name === author.zodiac);

    const handleLike = () => {
        setLiked(!liked);
        setLikeCount(prev => liked ? prev - 1 : prev + 1);
    };

    return (
        <div className="post-card glass-card animate-fade-in">
            <div className="post-header">
                <div className="post-author">
                    <div className="post-avatar-wrapper">
                        <img src={author.avatar} alt={author.name} className="post-avatar" />
                        <span className="post-zodiac-badge">{zodiac?.symbol}</span>
                    </div>
                    <div className="post-author-info">
                        <h4 className="post-author-name">{author.name}</h4>
                        <span className="post-meta">
                            {zodiac?.name} • {post.time}
                        </span>
                    </div>
                </div>
                <button className="btn-icon">
                    <MoreHorizontal size={18} />
                </button>
            </div>

            <p className="post-content">{post.content}</p>

            {post.image && (
                <div className="post-image-wrapper">
                    <img src={post.image} alt="Post" className="post-image" />
                </div>
            )}

            <div className="post-stats">
                <span>{likeCount} likes</span>
                <span>{post.comments.length} comments • {post.shares} shares</span>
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
                    {post.comments.map((comment, idx) => {
                        const commenter = getUserById(comment.userId);
                        return (
                            <div key={idx} className="post-comment">
                                <img src={commenter.avatar} alt={commenter.name} className="comment-avatar" />
                                <div className="comment-body">
                                    <span className="comment-author">{commenter.name}</span>
                                    <span className="comment-text">{comment.text}</span>
                                    <span className="comment-time">{comment.time}</span>
                                </div>
                            </div>
                        );
                    })}
                    <div className="comment-input-wrapper">
                        <input type="text" placeholder="Write a comment..." className="comment-input" />
                        <button className="btn-primary comment-send">Post</button>
                    </div>
                </div>
            )}
        </div>
    );
}
