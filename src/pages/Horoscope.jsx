import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Sparkles, MapPin, GraduationCap, Briefcase, Calendar, Clock, ChevronDown, Heart, Star, Zap, Check, X } from 'lucide-react';
import { zodiacSigns, compatibilityMatrix, users } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import './Horoscope.css';

const CITIES = [
    'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad',
    'Jaipur', 'Lucknow', 'Kochi', 'Bhopal', 'Coimbatore', 'Madurai', 'Varanasi',
    'Indore', 'Nagpur', 'Surat', 'Visakhapatnam', 'Thiruvananthapuram', 'Mysuru',
    'Udaipur', 'Jodhpur', 'Chandigarh', 'Dehradun', 'Rishikesh', 'Tiruchirappalli',
];

const NAKSHATRAS = [
    'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu',
    'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta',
    'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha',
    'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada',
    'Uttara Bhadrapada', 'Revati',
];

const PORUTHAM = [
    { name: 'Dina Porutham', desc: 'Health & longevity', max: 3 },
    { name: 'Gana Porutham', desc: 'Temperament match', max: 5 },
    { name: 'Mahendra Porutham', desc: 'Prosperity & growth', max: 2 },
    { name: 'Stree Deergha', desc: 'Marital happiness', max: 3 },
    { name: 'Yoni Porutham', desc: 'Physical compatibility', max: 4 },
    { name: 'Rashi Porutham', desc: 'Emotional bonding', max: 2 },
    { name: 'Rashyadhipathi', desc: 'Mutual understanding', max: 5 },
    { name: 'Vasya Porutham', desc: 'Mutual attraction', max: 2 },
    { name: 'Rajju Porutham', desc: 'Marital bond strength', max: 5 },
    { name: 'Vedha Porutham', desc: 'Obstacles check', max: 2 },
];

const getZodiacFromDob = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    const month = d.getMonth() + 1;
    const day = d.getDate();
    const signs = [
        { name: 'Capricorn', start: [1, 1], end: [1, 19] },
        { name: 'Aquarius', start: [1, 20], end: [2, 18] },
        { name: 'Pisces', start: [2, 19], end: [3, 20] },
        { name: 'Aries', start: [3, 21], end: [4, 19] },
        { name: 'Taurus', start: [4, 20], end: [5, 20] },
        { name: 'Gemini', start: [5, 21], end: [6, 20] },
        { name: 'Cancer', start: [6, 21], end: [7, 22] },
        { name: 'Leo', start: [7, 23], end: [8, 22] },
        { name: 'Virgo', start: [8, 23], end: [9, 22] },
        { name: 'Libra', start: [9, 23], end: [10, 22] },
        { name: 'Scorpio', start: [10, 23], end: [11, 21] },
        { name: 'Sagittarius', start: [11, 22], end: [12, 21] },
        { name: 'Capricorn', start: [12, 22], end: [12, 31] },
    ];
    const found = signs.find(s => {
        const afterStart = month > s.start[0] || (month === s.start[0] && day >= s.start[1]);
        const beforeEnd = month < s.end[0] || (month === s.end[0] && day <= s.end[1]);
        return afterStart && beforeEnd;
    });
    return found?.name || 'Aries';
};

const getNakshatra = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    const idx = (d.getDate() + d.getMonth()) % NAKSHATRAS.length;
    return NAKSHATRAS[idx];
};

const defaultBoyProfile = {
    name: 'Karthik Subramanian',
    age: 28,
    caste: 'Iyer',
    education: 'B.Tech, IIT Madras',
    profession: 'Software Engineer',
    location: 'Chennai',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face',
};

const defaultGirlProfile = {
    name: 'Divya Lakshmi',
    age: 25,
    caste: 'Nair',
    education: 'M.Sc, Anna University',
    profession: 'Data Analyst',
    location: 'Coimbatore',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
};

export default function Horoscope() {
    const { user } = useAuth();
    const location = useLocation();
    const targetUser = location.state?.targetUser;

    const [boyProfile, setBoyProfile] = useState(defaultBoyProfile);
    const [girlProfile, setGirlProfile] = useState(defaultGirlProfile);
    const [hasPartner, setHasPartner] = useState(!!targetUser);

    // Initialize state with real user / target data if available
    useEffect(() => {
        // If we came from discover, put target in right slot, me in left slot
        if (targetUser) {
            setHasPartner(true);
            setGirlProfile({
                name: targetUser.name,
                age: targetUser.age,
                caste: targetUser.caste || 'Unknown',
                education: targetUser.education || 'Graduate',
                profession: targetUser.profession || 'Professional',
                location: targetUser.location || 'India',
                avatar: targetUser.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face',
            });
            setGirlData(prev => ({ ...prev, dob: targetUser.dob || '2000-07-22', place: targetUser.location?.split(',')[0] || 'Mumbai' }));

            if (user) {
                const myProfile = users.find(u => u.username === user.username) || user;
                setBoyProfile({
                    name: myProfile.name,
                    age: myProfile.age || 28,
                    caste: myProfile.caste || 'Unknown',
                    education: myProfile.education || 'Graduate',
                    profession: myProfile.profession || 'Professional',
                    location: myProfile.location || 'India',
                    avatar: myProfile.avatar || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face',
                });
                setBoyData(prev => ({ ...prev, dob: myProfile.dob || '1998-03-15', place: myProfile.location?.split(',')[0] || 'Delhi' }));
            }
        } else if (user) {
            // Default to current user if no target
            const myProfile = users.find(u => u.username === user.username) || user;
            setBoyProfile({
                name: myProfile.name,
                age: myProfile.age || 28,
                caste: myProfile.caste || 'Unknown',
                education: myProfile.education || 'Graduate',
                profession: myProfile.profession || 'Professional',
                location: myProfile.location || 'India',
                avatar: myProfile.avatar || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face',
            });
            setBoyData(prev => ({ ...prev, dob: myProfile.dob || '1998-03-15', place: myProfile.location?.split(',')[0] || 'Delhi' }));
        }
    }, [targetUser, user]);

    const [boyData, setBoyData] = useState({ dob: '1998-03-15', time: '06:30', place: 'Delhi' });
    const [girlData, setGirlData] = useState({ dob: '2000-07-22', time: '14:15', place: 'Mumbai' });
    const [boyPlaceSuggestions, setBoyPlaceSuggestions] = useState([]);
    const [girlPlaceSuggestions, setGirlPlaceSuggestions] = useState([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [animationPhase, setAnimationPhase] = useState(0);
    const [poruthams, setPortuthams] = useState([]);
    const wheelRef = useRef(null);

    const boyZodiac = getZodiacFromDob(boyData.dob);
    const girlZodiac = getZodiacFromDob(girlData.dob);
    const boyZodiacData = zodiacSigns.find(z => z.name === boyZodiac);
    const girlZodiacData = zodiacSigns.find(z => z.name === girlZodiac);
    const boyNakshatra = getNakshatra(boyData.dob);
    const girlNakshatra = getNakshatra(girlData.dob);

    const handlePlaceInput = (value, isBoy) => {
        if (isBoy) {
            setBoyData(prev => ({ ...prev, place: value }));
            setBoyPlaceSuggestions(value.length > 0 ? CITIES.filter(c => c.toLowerCase().startsWith(value.toLowerCase())).slice(0, 5) : []);
        } else {
            setGirlData(prev => ({ ...prev, place: value }));
            setGirlPlaceSuggestions(value.length > 0 ? CITIES.filter(c => c.toLowerCase().startsWith(value.toLowerCase())).slice(0, 5) : []);
        }
    };

    const selectPlace = (city, isBoy) => {
        if (isBoy) { setBoyData(prev => ({ ...prev, place: city })); setBoyPlaceSuggestions([]); }
        else { setGirlData(prev => ({ ...prev, place: city })); setGirlPlaceSuggestions([]); }
    };

    const generatePortuthams = () => {
        return PORUTHAM.map(p => {
            const score = Math.floor(Math.random() * (p.max + 1));
            return { ...p, score, pass: score >= Math.ceil(p.max / 2) };
        });
    };

    const handleCheckCompatibility = () => {
        setShowResults(false);
        setIsAnimating(true);
        setAnimationPhase(1);

        setTimeout(() => setAnimationPhase(2), 1500);
        setTimeout(() => setAnimationPhase(3), 3000);
        setTimeout(() => {
            setIsAnimating(false);
            setAnimationPhase(0);
            setPortuthams(generatePortuthams());
            setShowResults(true);
        }, 4500);
    };

    const compatScore = boyZodiac && girlZodiac ? (compatibilityMatrix[boyZodiac]?.[girlZodiac] || 65) : 0;
    const totalPoruthScore = poruthams.reduce((s, p) => s + p.score, 0);
    const maxPoruthScore = PORUTHAM.reduce((s, p) => s + p.max, 0);
    const passedCount = poruthams.filter(p => p.pass).length;

    const getAIVerdict = () => {
        if (compatScore >= 85 && passedCount >= 7) return { level: 'excellent', title: 'Celestial Soulmates', emoji: '🌟', text: 'The stars have spoken — this is a divine match! Exceptional horoscope alignment with strong nakshatra porutham. This union is blessed by the cosmos for lasting happiness, prosperity, and deep emotional connection.', color: '#10b981' };
        if (compatScore >= 70 && passedCount >= 5) return { level: 'good', title: 'Highly Compatible', emoji: '✨', text: 'A very promising match with strong zodiac harmony. Most porutham criteria are fulfilled. Minor astrological adjustments through remedial pujas can further strengthen this bond. Recommended for marriage.', color: '#8b5cf6' };
        if (compatScore >= 50 && passedCount >= 4) return { level: 'moderate', title: 'Moderate Compatibility', emoji: '🔮', text: 'A workable match with areas of both harmony and growth. Some doshas detected that can be remedied through specific rituals. The couple\'s commitment and understanding will be key to a successful union.', color: '#f59e0b' };
        return { level: 'challenging', title: 'Needs Attention', emoji: '⚠️', text: 'This pairing shows some astrological challenges. Key porutham criteria are not fully met. Consult a detailed birth chart analysis with a qualified astrologer before proceeding. Remedial measures are strongly recommended.', color: '#ef4444' };
    };

    return (
        <div className="horoscope-page page-container">
            {/* Header */}
            <div className="match-header">
                <Sparkles size={28} className="match-header-icon" />
                <h1><span className="gradient-text">Soul</span>Book Matchmaking</h1>
                <p className="match-header-sub">Powered by Vedic astrology & cosmic intelligence</p>
            </div>

            {/* Profile Cards */}
            <div className={`match-profiles ${!hasPartner ? 'single-mode' : ''}`}>
                <div className={`profile-card boy glass-card glow-border ${isAnimating ? 'animate-float-left' : ''} ${!hasPartner ? 'centered-card' : ''}`}>
                    <div className="profile-card-ribbon boy-ribbon">Groom</div>
                    <div className="profile-card-avatar-ring boy-ring">
                        <img src={boyProfile.avatar} alt={boyProfile.name} className="profile-card-avatar" />
                        {boyZodiacData && <span className="profile-card-zodiac-badge">{boyZodiacData.symbol}</span>}
                    </div>
                    <h3 className="profile-card-name">{boyProfile.name}</h3>
                    <span className="profile-card-age">{boyProfile.age} years</span>
                    {boyZodiac && <span className="profile-card-sign boy-sign">{boyZodiacData?.symbol} {boyZodiac}</span>}
                    <div className="profile-card-details">
                        <div className="profile-card-detail"><GraduationCap size={14} />{boyProfile.education}</div>
                        <div className="profile-card-detail"><Briefcase size={14} />{boyProfile.profession}</div>
                        <div className="profile-card-detail"><MapPin size={14} />{boyProfile.location}</div>
                        <div className="profile-card-detail"><Star size={14} />{boyProfile.caste}</div>
                    </div>
                    {boyNakshatra && <div className="profile-card-nakshatra">🌟 {boyNakshatra} Nakshatra</div>}
                </div>

                {hasPartner ? (
                    <>
                        <div className="match-vs">
                            <div className={`match-heart-circle ${isAnimating ? 'animate-pulse-heart' : ''}`}>
                                <Heart size={28} fill={showResults ? '#ec4899' : 'none'} />
                            </div>
                            <span className="match-vs-text">VS</span>
                        </div>

                        <div className={`profile-card girl glass-card glow-border ${isAnimating ? 'animate-float-right' : ''}`}>
                            <div className="profile-card-ribbon girl-ribbon">Bride</div>
                            <div className="profile-card-avatar-ring girl-ring">
                                <img src={girlProfile.avatar} alt={girlProfile.name} className="profile-card-avatar" />
                                {girlZodiacData && <span className="profile-card-zodiac-badge">{girlZodiacData.symbol}</span>}
                            </div>
                            <h3 className="profile-card-name">{girlProfile.name}</h3>
                            <span className="profile-card-age">{girlProfile.age} years</span>
                            {girlZodiac && <span className="profile-card-sign girl-sign">{girlZodiacData?.symbol} {girlZodiac}</span>}
                            <div className="profile-card-details">
                                <div className="profile-card-detail"><GraduationCap size={14} />{girlProfile.education}</div>
                                <div className="profile-card-detail"><Briefcase size={14} />{girlProfile.profession}</div>
                                <div className="profile-card-detail"><MapPin size={14} />{girlProfile.location}</div>
                                <div className="profile-card-detail"><Star size={14} />{girlProfile.caste}</div>
                            </div>
                            {girlNakshatra && <div className="profile-card-nakshatra">🌟 {girlNakshatra} Nakshatra</div>}
                        </div>
                    </>
                ) : (
                    <div className="add-partner-placeholder glass-card glow-border" onClick={() => setHasPartner(true)}>
                        <div className="add-partner-icon-wrap">
                            <X size={32} className="add-partner-plus" style={{ transform: 'rotate(45deg)' }} />
                        </div>
                        <h3>Add Partner</h3>
                        <p>Select a partner to check cosmic compatibility</p>
                        <button className="btn-secondary add-partner-btn">
                            <Star size={16} /> Choose from Discover
                        </button>
                    </div>
                )}
            </div>

            {/* Birth Entry Form */}
            <div className="birth-form-section glass-card">
                <h3 className="birth-form-title">
                    <Calendar size={20} /> Enter Birth Details
                </h3>
                <div className="birth-form-grid">
                    {/* Boy's Details */}
                    <div className="birth-form-col">
                        <h4 className="birth-col-label boy-label">👨 {hasPartner ? "Groom's Details" : "Your Details"}</h4>
                        <div className="birth-field">
                            <label>Date of Birth</label>
                            <div className="birth-input-wrap">
                                <Calendar size={16} />
                                <input type="date" value={boyData.dob} onChange={e => setBoyData(prev => ({ ...prev, dob: e.target.value }))} style={{ colorScheme: 'dark' }} />
                            </div>
                        </div>
                        <div className="birth-field">
                            <label>Birth Time</label>
                            <div className="birth-input-wrap">
                                <Clock size={16} />
                                <input type="time" value={boyData.time} onChange={e => setBoyData(prev => ({ ...prev, time: e.target.value }))} style={{ colorScheme: 'dark' }} />
                            </div>
                        </div>
                        <div className="birth-field">
                            <label>Birth Place</label>
                            <div className="birth-input-wrap autocomplete-wrap">
                                <MapPin size={16} />
                                <input type="text" placeholder="Type city..." value={boyData.place} onChange={e => handlePlaceInput(e.target.value, true)} onBlur={() => setTimeout(() => setBoyPlaceSuggestions([]), 200)} />
                                {boyPlaceSuggestions.length > 0 && (
                                    <div className="autocomplete-dropdown">
                                        {boyPlaceSuggestions.map(c => (
                                            <div key={c} className="autocomplete-item" onMouseDown={() => selectPlace(c, true)}>{c}</div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {hasPartner && (
                        <>
                            <div className="birth-form-divider" />
                            <div className="birth-form-col">
                                <h4 className="birth-col-label girl-label">👩 Bride's Details</h4>
                                <div className="birth-field">
                                    <label>Date of Birth</label>
                                    <div className="birth-input-wrap">
                                        <Calendar size={16} />
                                        <input type="date" value={girlData.dob} onChange={e => setGirlData(prev => ({ ...prev, dob: e.target.value }))} style={{ colorScheme: 'dark' }} />
                                    </div>
                                </div>
                                <div className="birth-field">
                                    <label>Birth Time</label>
                                    <div className="birth-input-wrap">
                                        <Clock size={16} />
                                        <input type="time" value={girlData.time} onChange={e => setGirlData(prev => ({ ...prev, time: e.target.value }))} style={{ colorScheme: 'dark' }} />
                                    </div>
                                </div>
                                <div className="birth-field">
                                    <label>Birth Place</label>
                                    <div className="birth-input-wrap autocomplete-wrap">
                                        <MapPin size={16} />
                                        <input type="text" placeholder="Type city..." value={girlData.place} onChange={e => handlePlaceInput(e.target.value, false)} onBlur={() => setTimeout(() => setGirlPlaceSuggestions([]), 200)} />
                                        {girlPlaceSuggestions.length > 0 && (
                                            <div className="autocomplete-dropdown">
                                                {girlPlaceSuggestions.map(c => (
                                                    <div key={c} className="autocomplete-item" onMouseDown={() => selectPlace(c, false)}>{c}</div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                <button className="btn-primary match-check-btn" onClick={handleCheckCompatibility} disabled={isAnimating}>
                    {isAnimating ? (
                        <><span className="spinner" /> Analyzing cosmic alignment...</>
                    ) : (
                        <><Zap size={20} /> {hasPartner ? "Check Compatibility" : "Generate Personal Chart"}</>
                    )}
                </button>
            </div>

            {!hasPartner && !showResults && (
                <div className="personal-cosmic-weather animate-slide-up">
                    <h2 className="section-title"><Sparkles size={24} /> Your Cosmic Weather</h2>
                    <div className="weather-grid">
                        <div className="weather-card glass-card">
                            <span className="weather-tag">Daily</span>
                            <h3>Focus & Clarity</h3>
                            <p>Mercury aligns with your Moon today, bringing exceptional clarity to complex conversations. It's a great day for signing contracts or expressing feelings.</p>
                            <div className="weather-stat">
                                <span>Luck</span>
                                <div className="stat-bar"><div className="stat-fill" style={{ width: '85%' }}></div></div>
                            </div>
                        </div>
                        <div className="weather-card glass-card">
                            <span className="weather-tag">Weekly</span>
                            <h3>Creative Surge</h3>
                            <p>Venus enters your second house this week, sparking a massive creative surge and potential financial gains through artistic pursuits.</p>
                            <div className="weather-stat">
                                <span>Energy</span>
                                <div className="stat-bar"><div className="stat-fill" style={{ width: '70%' }}></div></div>
                            </div>
                        </div>
                        <div className="weather-card glass-card">
                            <span className="weather-tag">Monthly</span>
                            <h3>Major Shift</h3>
                            <p>A significant planetary shift in mid-month points toward a change in your living situation or a deep internal realization that changes your path.</p>
                            <div className="weather-stat">
                                <span>Love</span>
                                <div className="stat-bar"><div className="stat-fill" style={{ width: '92%' }}></div></div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Animation Overlay */}
            {isAnimating && (
                <div className="match-animation-overlay">
                    <div className="match-animation-container">
                        {/* Particles */}
                        {Array.from({ length: 30 }).map((_, i) => (
                            <div key={i} className="glow-particle" style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 2}s`,
                                animationDuration: `${1.5 + Math.random() * 2}s`,
                                width: `${3 + Math.random() * 6}px`,
                                height: `${3 + Math.random() * 6}px`,
                            }} />
                        ))}

                        {/* Zodiac Wheel */}
                        <div className={`anim-zodiac-wheel ${animationPhase >= 1 ? 'spinning' : ''}`} ref={wheelRef}>
                            {zodiacSigns.map((z, i) => {
                                const angle = (i * 30) - 90;
                                const rad = (angle * Math.PI) / 180;
                                const r = 120;
                                return (
                                    <span key={z.name} className={`anim-zodiac-sign ${z.name === boyZodiac || z.name === girlZodiac ? 'highlighted' : ''}`}
                                        style={{ left: `calc(50% + ${r * Math.cos(rad)}px)`, top: `calc(50% + ${r * Math.sin(rad)}px)` }}>
                                        {z.symbol}
                                    </span>
                                );
                            })}
                        </div>

                        {/* Floating profiles */}
                        {animationPhase >= 2 && (
                            <>
                                <img src={boyProfile.avatar} alt="" className="anim-profile-float boy-float" />
                                <img src={girlProfile.avatar} alt="" className="anim-profile-float girl-float" />
                                <div className="anim-connection-line" />
                            </>
                        )}

                        {/* Phase text */}
                        <div className="anim-phase-text">
                            {animationPhase === 1 && 'Rotating zodiac wheel...'}
                            {animationPhase === 2 && 'Aligning cosmic energies...'}
                            {animationPhase === 3 && 'Generating AI verdict...'}
                        </div>
                    </div>
                </div>
            )}

            {/* Results */}
            {showResults && (
                <div className="match-results animate-slide-up">
                    {/* Birth Charts Side-by-Side */}
                    <div className="birth-charts-section">
                        <h3 className="results-section-title gradient-text">📊 {hasPartner ? "Birth Chart Comparison" : "Your Birth Chart Analysis"}</h3>
                        <div className={`birth-charts-grid ${!hasPartner ? 'single-chart' : ''}`}>
                            <div className="birth-chart-card glass-card">
                                <h4 className="chart-card-name">{boyProfile.name}</h4>
                                <div className="chart-visual">
                                    <div className="chart-rashi-grid">
                                        {Array.from({ length: 12 }).map((_, i) => (
                                            <div key={i} className={`rashi-cell ${i === 0 ? 'lagna-cell' : ''}`}>
                                                <span className="rashi-num">{i + 1}</span>
                                                {i === 0 && <span className="rashi-label">Lagna</span>}
                                                {i === 3 && <span className="rashi-planet">☀️</span>}
                                                {i === 5 && <span className="rashi-planet">🌙</span>}
                                                {i === 7 && <span className="rashi-planet">♂️</span>}
                                                {i === 1 && <span className="rashi-planet">♀️</span>}
                                                {i === 9 && <span className="rashi-planet">♃</span>}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="chart-details">
                                    <div className="chart-detail-row"><span>Rashi:</span><strong>{boyZodiac}</strong></div>
                                    <div className="chart-detail-row"><span>Nakshatra:</span><strong>{boyNakshatra}</strong></div>
                                    <div className="chart-detail-row"><span>DOB:</span><strong>{boyData.dob}</strong></div>
                                    <div className="chart-detail-row"><span>Time:</span><strong>{boyData.time}</strong></div>
                                    <div className="chart-detail-row"><span>Place:</span><strong>{boyData.place}</strong></div>
                                </div>
                            </div>

                            {hasPartner && (
                                <div className="birth-chart-card glass-card">
                                    <h4 className="chart-card-name">{girlProfile.name}</h4>
                                    <div className="chart-visual">
                                        <div className="chart-rashi-grid">
                                            {Array.from({ length: 12 }).map((_, i) => (
                                                <div key={i} className={`rashi-cell ${i === 0 ? 'lagna-cell' : ''}`}>
                                                    <span className="rashi-num">{i + 1}</span>
                                                    {i === 0 && <span className="rashi-label">Lagna</span>}
                                                    {i === 6 && <span className="rashi-planet">☀️</span>}
                                                    {i === 2 && <span className="rashi-planet">🌙</span>}
                                                    {i === 4 && <span className="rashi-planet">♂️</span>}
                                                    {i === 8 && <span className="rashi-planet">♀️</span>}
                                                    {i === 11 && <span className="rashi-planet">♃</span>}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="chart-details">
                                        <div className="chart-detail-row"><span>Rashi:</span><strong>{girlZodiac}</strong></div>
                                        <div className="chart-detail-row"><span>Nakshatra:</span><strong>{girlNakshatra}</strong></div>
                                        <div className="chart-detail-row"><span>DOB:</span><strong>{girlData.dob}</strong></div>
                                        <div className="chart-detail-row"><span>Time:</span><strong>{girlData.time}</strong></div>
                                        <div className="chart-detail-row"><span>Place:</span><strong>{girlData.place}</strong></div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {hasPartner && (
                        <>
                            {/* Nakshatra Porutham */}
                            <div className="porutham-section">
                                <h3 className="results-section-title gradient-text">🕉️ Nakshatra Porutham ({totalPoruthScore}/{maxPoruthScore})</h3>
                                <div className="porutham-grid">
                                    {poruthams.map((p, idx) => (
                                        <div key={idx} className={`porutham-card glass-card ${p.pass ? 'porutham-pass' : 'porutham-fail'}`}>
                                            <div className="porutham-icon">
                                                {p.pass ? <Check size={18} /> : <X size={18} />}
                                            </div>
                                            <div className="porutham-info">
                                                <span className="porutham-name">{p.name}</span>
                                                <span className="porutham-desc">{p.desc}</span>
                                            </div>
                                            <div className="porutham-score">
                                                <span className="porutham-score-num">{p.score}/{p.max}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Zodiac Compatibility Score */}
                            <div className="compat-score-section glass-card glow-border">
                                <h3>Zodiac Compatibility</h3>
                                <div className="compat-visual">
                                    <div className="compat-sign-display">
                                        <span className="compat-sign-big">{boyZodiacData?.symbol}</span>
                                        <span>{boyZodiac}</span>
                                    </div>
                                    <div className="compat-score-ring">
                                        <svg viewBox="0 0 120 120">
                                            <circle cx="60" cy="60" r="52" className="compat-ring-bg" />
                                            <circle cx="60" cy="60" r="52" className="compat-ring-fill"
                                                style={{
                                                    strokeDasharray: `${2 * Math.PI * 52}`,
                                                    strokeDashoffset: `${2 * Math.PI * 52 * (1 - compatScore / 100)}`,
                                                }}
                                            />
                                        </svg>
                                        <span className="compat-score-center">{compatScore}%</span>
                                    </div>
                                    <div className="compat-sign-display">
                                        <span className="compat-sign-big">{girlZodiacData?.symbol}</span>
                                        <span>{girlZodiac}</span>
                                    </div>
                                </div>
                            </div>

                            {/* AI Verdict */}
                            {(() => {
                                const verdict = getAIVerdict();
                                return (
                                    <div className="ai-verdict glass-card" style={{ borderColor: verdict.color }}>
                                        <div className="ai-verdict-header">
                                            <div className="ai-verdict-badge" style={{ background: verdict.color }}>
                                                <Sparkles size={18} /> AI Verdict
                                            </div>
                                            <h2 className="ai-verdict-title" style={{ color: verdict.color }}>
                                                {verdict.emoji} {verdict.title}
                                            </h2>
                                        </div>
                                        <p className="ai-verdict-text">{verdict.text}</p>
                                        <div className="ai-verdict-stats">
                                            <div className="verdict-stat">
                                                <span className="verdict-stat-label">Zodiac Match</span>
                                                <span className="verdict-stat-value" style={{ color: verdict.color }}>{compatScore}%</span>
                                            </div>
                                            <div className="verdict-stat">
                                                <span className="verdict-stat-label">Porutham Score</span>
                                                <span className="verdict-stat-value" style={{ color: verdict.color }}>{totalPoruthScore}/{maxPoruthScore}</span>
                                            </div>
                                            <div className="verdict-stat">
                                                <span className="verdict-stat-label">Criteria Passed</span>
                                                <span className="verdict-stat-value" style={{ color: verdict.color }}>{passedCount}/{PORUTHAM.length}</span>
                                            </div>
                                            <div className="verdict-stat">
                                                <span className="verdict-stat-label">Boy Nakshatra</span>
                                                <span className="verdict-stat-value">{boyNakshatra}</span>
                                            </div>
                                            <div className="verdict-stat">
                                                <span className="verdict-stat-label">Girl Nakshatra</span>
                                                <span className="verdict-stat-value">{girlNakshatra}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })()}
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
