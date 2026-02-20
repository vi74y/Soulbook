import { Image, Video, Smile, MapPin } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './CreatePost.css';

export default function CreatePost() {
    const { user } = useAuth();

    return (
        <div className="create-post glass-card">
            <div className="create-post-top">
                <img src={user?.avatar} alt={user?.name} className="create-post-avatar" />
                <div className="create-post-input-wrapper">
                    <input
                        type="text"
                        placeholder={`Share your wedding story, ${user?.name?.split(' ')[0]}! 💍✨`}
                        className="create-post-input"
                    />
                </div>
            </div>
            <div className="create-post-actions">
                <button className="create-post-action">
                    <Image size={18} style={{ color: 'var(--accent-green)' }} />
                    <span>Photo</span>
                </button>
                <button className="create-post-action">
                    <Video size={18} style={{ color: 'var(--accent-pink)' }} />
                    <span>Video</span>
                </button>
                <button className="create-post-action">
                    <Smile size={18} style={{ color: 'var(--accent-gold)' }} />
                    <span>Feeling</span>
                </button>
                <button className="create-post-action hide-mobile">
                    <MapPin size={18} style={{ color: 'var(--accent-cyan)' }} />
                    <span>Location</span>
                </button>
            </div>
        </div>
    );
}
