import { Plus } from 'lucide-react';
import { getUserById, zodiacSigns } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import './StoryBar.css';

export default function StoryBar({ stories }) {
    const { user } = useAuth();

    return (
        <div className="storybar">
            <div className="storybar-scroll">
                <div className="story-item story-add">
                    <img src={user?.avatar} alt="Your story" className="story-bg" />
                    <div className="story-overlay"></div>
                    <div className="story-add-button">
                        <Plus size={20} />
                    </div>
                    <span className="story-name">Add Story</span>
                </div>

                {stories.map((story, idx) => {
                    const storyUser = getUserById(story.userId);
                    const zodiac = zodiacSigns.find(z => z.name === storyUser.zodiac);
                    // Use story image if available, otherwise just use their avatar as a blurry background
                    const bgImage = story.image || storyUser.avatar;

                    return (
                        <div key={idx} className={`story-item ${story.unseen ? 'unseen' : 'seen'}`}>
                            <img src={bgImage} alt="" className="story-bg" />
                            <div className="story-overlay"></div>

                            <div className="story-profile-top">
                                <div className="story-avatar-ring">
                                    <img src={storyUser.avatar} alt={storyUser.name} className="story-avatar" />
                                </div>
                                <span className="story-zodiac">{zodiac?.symbol}</span>
                            </div>

                            <span className="story-name">{storyUser.name.split(' ')[0]}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
