import { useState, useRef } from 'react';
import { Sparkles, Filter, MapPin, GraduationCap, Briefcase, Star, Heart, MessageSquare, X, Users, UserPlus } from 'lucide-react';
import { users, matchSuggestions, getUserById, zodiacSigns } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Discover.css';

export default function Discover() {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Core Layout States
    const [showFilters, setShowFilters] = useState(false);

    // Slot Machine States
    const [isSpinning, setIsSpinning] = useState(false);
    const [showResult, setShowResult] = useState(false);
    const [selectedMatch, setSelectedMatch] = useState(null);
    const [spinTracks, setSpinTracks] = useState([[], [], []]);
    const [spinOffsets, setSpinOffsets] = useState([0, 0, 0]);
    const [spinDurations, setSpinDurations] = useState([0, 0, 0]);
    const [isBlurry, setIsBlurry] = useState([false, false, false]);

    // ... keeping filter states same

    // Filter States
    const [filterZodiac, setFilterZodiac] = useState('');
    const [filterAgeMin, setFilterAgeMin] = useState('');
    const [filterAgeMax, setFilterAgeMax] = useState('');
    const [filterEducation, setFilterEducation] = useState('');
    const [filterLocation, setFilterLocation] = useState('');

    const [chatPopupUser, setChatPopupUser] = useState(null);
    const [mutualsPopupUser, setMutualsPopupUser] = useState(null);
    const [chatMessage, setChatMessage] = useState('');

    let matches = matchSuggestions.map(m => ({
        ...m,
        user: getUserById(m.withUserId || m.userId),
    })).filter(m => m.user);

    // Apply Filters
    matches = matches.filter(m => {
        const u = m.user;
        if (filterZodiac && u.zodiac !== filterZodiac) return false;
        if (filterAgeMin && u.age < parseInt(filterAgeMin)) return false;
        if (filterAgeMax && u.age > parseInt(filterAgeMax)) return false;
        if (filterEducation && u.education && !u.education.toLowerCase().includes(filterEducation.toLowerCase())) return false;
        if (filterLocation && u.location && !u.location.toLowerCase().includes(filterLocation.toLowerCase())) return false;
        return true;
    });

    const suggestedUsers = users.filter(u => u.username !== user?.username).slice(0, 5);

    // Ensure we have a valid logged in user profile to display
    const myProfile = users.find(u => u.username === user?.username) || users[0];
    const myZodiacData = zodiacSigns.find(z => z.name === myProfile.zodiac);

    // Duplicating matches for the spinning reel effect
    const reelMatches = [...matches, ...matches, ...matches, ...matches, ...matches];

    const spinReel = () => {
        if (isSpinning || matches.length < 3) return;

        setIsSpinning(true);
        setShowResult(false);
        setSelectedMatch(null);
        setIsBlurry([false, false, false]);
        setSpinDurations([0, 0, 0]);
        setSpinOffsets([0, 0, 0]);

        // Pick a random winner for the center reel
        const winnerIdx = Math.floor(Math.random() * matches.length);
        const winner = matches[winnerIdx];

        const generateTrack = (targetMatch) => {
            const track = [];
            for (let i = 0; i < 30; i++) {
                // Shuffle array a bit for variety
                const shuffled = [...matches].sort(() => 0.5 - Math.random());
                track.push(...shuffled);
            }
            const targetGlobalIndex = track.length - 10;
            track[targetGlobalIndex] = targetMatch;
            return { track, targetIndex: targetGlobalIndex };
        };

        // Generate 3 tracks. The middle track gets the actual winner.
        const t1 = generateTrack(matches[Math.floor(Math.random() * matches.length)]);
        const t2 = generateTrack(winner); // Winner in center reel
        const t3 = generateTrack(matches[Math.floor(Math.random() * matches.length)]);

        setSpinTracks([t1.track, t2.track, t3.track]);

        // Wait a tick for React to render the massive lists
        setTimeout(() => {
            const ITEM_HEIGHT = 160; // 140px image + 20px gap

            // Staggered stop times
            const baseTime = 3000;
            const stopTimes = [baseTime, baseTime + 800, baseTime + 1600];

            setIsBlurry([true, true, true]);
            setSpinDurations(stopTimes);

            // Calculate exact scroll distance to center the targeted index
            // viewport is ~500px tall. Middle is 250px. Center of 140px card is 70px.
            // Offset for exact center = 250 - 70 = 180px adjustment from top.
            // Let's use 160px for visually consistent centering based on chassis pad.
            const offsetAdjustment = 170;

            setSpinOffsets([
                -(t1.targetIndex * ITEM_HEIGHT - offsetAdjustment),
                -(t2.targetIndex * ITEM_HEIGHT - offsetAdjustment),
                -(t3.targetIndex * ITEM_HEIGHT - offsetAdjustment)
            ]);

            // Clear blur as they stop
            setTimeout(() => setIsBlurry(prev => [false, prev[1], prev[2]]), stopTimes[0] - 800);
            setTimeout(() => setIsBlurry(prev => [prev[0], false, prev[2]]), stopTimes[1] - 800);
            setTimeout(() => setIsBlurry(prev => [prev[0], prev[1], false]), stopTimes[2] - 800);

            // Complete the spin and show the overlay
            setTimeout(() => {
                setIsSpinning(false);
                setSelectedMatch(winner);
                setShowResult(true);
            }, stopTimes[2] + 400);

        }, 50);
    };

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
                <div className="discover-filters animate-fade-in">
                    <div className="filter-group">
                        <label>Zodiac Sign</label>
                        <select className="filter-select" value={filterZodiac} onChange={e => setFilterZodiac(e.target.value)}>
                            <option value="">All Signs</option>
                            {zodiacSigns.map(z => <option key={z.name} value={z.name}>{z.symbol} {z.name}</option>)}
                        </select>
                    </div>
                    <div className="filter-group">
                        <label>Age Range</label>
                        <div className="filter-range">
                            <input type="number" placeholder="18" className="filter-input" min="18" max="60" value={filterAgeMin} onChange={e => setFilterAgeMin(e.target.value)} />
                            <span>to</span>
                            <input type="number" placeholder="35" className="filter-input" min="18" max="60" value={filterAgeMax} onChange={e => setFilterAgeMax(e.target.value)} />
                        </div>
                    </div>
                    <div className="filter-group">
                        <label>Education</label>
                        <select className="filter-select" value={filterEducation} onChange={e => setFilterEducation(e.target.value)}>
                            <option value="">Any</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Medical">Medical</option>
                            <option value="MBA">MBA</option>
                            <option value="Arts">Arts</option>
                            <option value="Design">Design</option>
                        </select>
                    </div>
                    <div className="filter-group">
                        <label>Location</label>
                        <input type="text" placeholder="Any city..." className="filter-input" value={filterLocation} onChange={e => setFilterLocation(e.target.value)} />
                    </div>
                </div>
            )}

            <div className="discover-cosmic-grid">
                {/* 1. Left User Context Panel */}
                <div className="user-cosmic-panel">
                    <div className="user-profile-header">
                        <div className="user-profile-avatar-wrap">
                            <img src={myProfile.avatar} alt="You" className="user-profile-avatar" />
                            {myZodiacData && <div className="user-profile-zodiac">{myZodiacData.symbol}</div>}
                        </div>
                        <div className="user-profile-info-compact">
                            <h3>{myProfile.name}, {myProfile.age}</h3>
                            <p>📍 {myProfile.location}</p>
                        </div>
                    </div>
                    <div className="user-traits">
                        <div className="user-trait"><Star size={16} /> <span>Zodiac: {myProfile.zodiac}</span></div>
                        <div className="user-trait"><GraduationCap size={16} /> <span>{myProfile.education || 'Graduate'}</span></div>
                        <div className="user-trait"><Briefcase size={16} /> <span>{myProfile.profession || 'Professional'}</span></div>
                    </div>
                    <button className="btn-edit-prefs" onClick={() => setShowFilters(!showFilters)}>
                        Edit Preferences
                    </button>
                </div>

                {/* 2. Center Slot Machine Chassis */}
                <div className="slot-machine-chassis">
                    {matches.length < 3 ? (
                        <div className="glass-card animate-fade-in" style={{ padding: '40px', textAlign: 'center', margin: 'auto' }}>
                            <h3>Not enough cosmic matches</h3>
                            <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>Try adjusting your filters.</p>
                            <button className="btn-primary" style={{ marginTop: '20px' }} onClick={() => {
                                setFilterZodiac('');
                                setFilterAgeMin('');
                                setFilterAgeMax('');
                                setFilterEducation('');
                                setFilterLocation('');
                            }}>Clear Filters</button>
                        </div>
                    ) : (
                        <div className="slot-reel-viewport">
                            {[0, 1, 2].map((reelIdx) => (
                                <div
                                    key={`reel-${reelIdx}`}
                                    className={`slot-reel-track ${isBlurry[reelIdx] ? 'is-blurry' : ''}`}
                                    style={{
                                        transform: `translateY(${spinOffsets[reelIdx]}px)`,
                                        transition: spinDurations[reelIdx] > 0 ? `transform ${spinDurations[reelIdx]}ms cubic-bezier(0.1, 0.9, 0.2, 1)` : 'none'
                                    }}
                                >
                                    {(!isSpinning && !showResult) ? (
                                        reelMatches.slice(reelIdx * 5, reelIdx * 5 + 5).map((m, i) => (
                                            <div key={`static-${i}`} className="slot-candidate-card">
                                                <img src={m.user.avatar} alt="" />
                                            </div>
                                        ))
                                    ) : (
                                        spinTracks[reelIdx].map((m, idx) => {
                                            const isActive = !isSpinning && showResult && idx === spinTracks[reelIdx].length - 10;
                                            return (
                                                <div
                                                    key={`spin-${idx}`}
                                                    className={`slot-candidate-card ${isActive ? 'active-result' : ''}`}
                                                >
                                                    <img src={m.user.avatar} alt="" />
                                                </div>
                                            );
                                        })
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                    <button
                        className="spin-machine-base"
                        onClick={spinReel}
                        disabled={isSpinning || matches.length < 3}
                    >
                        <Sparkles size={20} />
                        {isSpinning ? 'ALIGNING STARS...' : 'FIND MY MATCH'}
                    </button>
                </div>

                {/* 3. Right Match Reveal Panel (Persistent Phone UI) */}
                <div className={`phone-reveal-panel ${!showResult ? 'empty-state' : ''}`}>
                    {!showResult ? (
                        <div className="animate-fade-in">
                            <Sparkles size={40} style={{ opacity: 0.2, margin: '0 auto 20px auto' }} />
                            <p>Spin the cosmic reels<br />to find your match.</p>
                        </div>
                    ) : (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                            <div className="match-reveal-avatars">
                                <img src={selectedMatch.user.avatar} className="reveal-avatar" alt={selectedMatch.user.name} />
                                <div className="reveal-score-badge">{selectedMatch.compatibilityScore}%</div>
                            </div>
                            <h2 className="match-reveal-title">{selectedMatch.user.name}, {selectedMatch.user.age}</h2>
                            <div className="match-reveal-subtitle">
                                <Star size={14} /> {selectedMatch.user.zodiac}
                            </div>

                            <div className="match-stats-row" style={{ textAlign: 'left' }}>
                                <div className="match-stat">📍 {selectedMatch.user.location}</div>
                                <div className="match-stat">🎓 {selectedMatch.user.education}</div>
                                <div className="match-stat">💼 {selectedMatch.user.profession}</div>
                            </div>

                            <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                                <button className="btn-secondary" style={{ flex: 1, padding: '12px' }} onClick={() => setShowResult(false)}>
                                    Reset
                                </button>
                                <button className="btn-say-hi" style={{ flex: 2, marginTop: 0 }} onClick={() => navigate('/horoscope', { state: { targetUser: selectedMatch.user } })}>
                                    Analyze Match
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Mutual Connections Popup Modal */}
            {mutualsPopupUser && (
                <div className="chat-popup-overlay" onClick={() => setMutualsPopupUser(null)}>
                    <div className="chat-popup-content glass-card animate-slide-up" onClick={e => e.stopPropagation()}>
                        <div className="chat-popup-header">
                            <div>
                                <h4 style={{ fontSize: '1.1rem' }}>Mutual Connections</h4>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>People you both know</span>
                            </div>
                            <button className="btn-icon-small" onClick={() => setMutualsPopupUser(null)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="chat-popup-body" style={{ padding: '20px', gap: '16px' }}>
                            {suggestedUsers.map(su => (
                                <div key={su.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <img src={su.avatar || `https://ui-avatars.com/api/?name=${su.name}&background=6366f1&color=fff`} alt={su.name} style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
                                        <span style={{ fontWeight: '600', fontSize: '0.95rem' }}>{su.name}</span>
                                    </div>
                                    <button
                                        className="btn-primary"
                                        style={{ padding: '6px 14px', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}
                                        onClick={() => {
                                            setMutualsPopupUser(null);
                                            setChatPopupUser(su);
                                        }}
                                    >
                                        <MessageSquare size={14} /> Chat
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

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
                                <span style={{ transform: 'translateX(-2px)' }}>→</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

