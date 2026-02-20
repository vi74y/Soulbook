import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Sparkles, Calendar, ChevronRight, ChevronLeft, BookHeart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { zodiacSigns } from '../data/mockData';
import './Auth.css';

export default function Signup() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '', email: '', password: '',
        dob: '', zodiac: '',
        education: '', profession: '', location: '',
    });
    const { signup } = useAuth();
    const navigate = useNavigate();

    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const getZodiacFromDob = (dateStr) => {
        if (!dateStr) return '';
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

    const handleDobChange = (val) => {
        updateField('dob', val);
        const z = getZodiacFromDob(val);
        updateField('zodiac', z);
    };

    const handleSubmit = () => {
        signup(formData);
        navigate('/');
    };

    return (
        <div className="auth-page">
            <div className="auth-stars">
                {Array.from({ length: 50 }).map((_, i) => (
                    <div
                        key={i}
                        className="auth-star"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            width: `${Math.random() * 3 + 1}px`,
                            height: `${Math.random() * 3 + 1}px`,
                        }}
                    />
                ))}
            </div>

            <div className="auth-container animate-slide-up">
                <div className="auth-brand">
                    <div className="auth-logo"><BookHeart size={32} /></div>
                    <h1><span className="gradient-text">Soul</span>Book</h1>
                    <p className="auth-tagline">Discover your cosmic destiny</p>
                </div>

                <div className="signup-steps">
                    <div className={`signup-step ${step === 1 ? 'active' : step > 1 ? 'done' : ''}`} />
                    <div className={`signup-step ${step === 2 ? 'active' : step > 2 ? 'done' : ''}`} />
                    <div className={`signup-step ${step === 3 ? 'active' : ''}`} />
                </div>

                {step === 1 && (
                    <div className="auth-form animate-fade-in">
                        <div className="auth-field">
                            <User size={18} className="auth-field-icon" />
                            <input placeholder="Full name" value={formData.name} onChange={e => updateField('name', e.target.value)} />
                        </div>
                        <div className="auth-field">
                            <Mail size={18} className="auth-field-icon" />
                            <input type="email" placeholder="Email address" value={formData.email} onChange={e => updateField('email', e.target.value)} />
                        </div>
                        <div className="auth-field">
                            <Lock size={18} className="auth-field-icon" />
                            <input type="password" placeholder="Password" value={formData.password} onChange={e => updateField('password', e.target.value)} />
                        </div>
                        <button className="btn-primary auth-submit" onClick={() => setStep(2)}>
                            Next <ChevronRight size={18} />
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="auth-form animate-fade-in">
                        <div className="auth-field">
                            <Calendar size={18} className="auth-field-icon" />
                            <input type="date" value={formData.dob} onChange={e => handleDobChange(e.target.value)} style={{ colorScheme: 'dark' }} />
                        </div>

                        {formData.zodiac && (
                            <p style={{ textAlign: 'center', color: 'var(--accent-purple)', fontWeight: 600, fontSize: '0.9rem' }}>
                                Your sign: {zodiacSigns.find(z => z.name === formData.zodiac)?.symbol} {formData.zodiac}
                            </p>
                        )}

                        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            Or pick your sign manually:
                        </p>

                        <div className="auth-zodiac-grid">
                            {zodiacSigns.map(z => (
                                <div
                                    key={z.name}
                                    className={`auth-zodiac-item ${formData.zodiac === z.name ? 'selected' : ''}`}
                                    onClick={() => updateField('zodiac', z.name)}
                                >
                                    <span className="zodiac-symbol">{z.symbol}</span>
                                    <span>{z.name}</span>
                                </div>
                            ))}
                        </div>

                        <div className="signup-nav">
                            <button className="btn-secondary" onClick={() => setStep(1)}>
                                <ChevronLeft size={18} /> Back
                            </button>
                            <button className="btn-primary" onClick={() => setStep(3)}>
                                Next <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                )}

                {step === 3 && (
                    <div className="auth-form animate-fade-in">
                        <div className="auth-field">
                            <input placeholder="Education (e.g. MBA, IIT Delhi)" value={formData.education} onChange={e => updateField('education', e.target.value)} style={{ paddingLeft: '16px' }} />
                        </div>
                        <div className="auth-field">
                            <input placeholder="Profession" value={formData.profession} onChange={e => updateField('profession', e.target.value)} style={{ paddingLeft: '16px' }} />
                        </div>
                        <div className="auth-field">
                            <input placeholder="City, Country" value={formData.location} onChange={e => updateField('location', e.target.value)} style={{ paddingLeft: '16px' }} />
                        </div>

                        <div className="signup-nav">
                            <button className="btn-secondary" onClick={() => setStep(2)}>
                                <ChevronLeft size={18} /> Back
                            </button>
                            <button className="btn-primary" onClick={handleSubmit}>
                                <Sparkles size={18} /> Launch My Journey
                            </button>
                        </div>
                    </div>
                )}

                <p className="auth-switch">
                    Already have an account? <Link to="/login" className="auth-switch-link">Log In</Link>
                </p>
            </div>
        </div>
    );
}
