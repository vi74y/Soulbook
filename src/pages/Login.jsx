import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, BookHeart, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        login(email, password);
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
                            left: `${Math.random() * 100}% `,
                            top: `${Math.random() * 100}% `,
                            animationDelay: `${Math.random() * 3} s`,
                            width: `${Math.random() * 3 + 1} px`,
                            height: `${Math.random() * 3 + 1} px`,
                        }}
                    />
                ))}
            </div>

            <div className="auth-container animate-slide-up">
                <div className="auth-brand">
                    <div className="auth-logo">
                        <BookHeart size={32} />
                    </div>
                    <h1><span className="gradient-text">Soul</span>Book</h1>
                    <p className="auth-tagline">Where the stars align your destiny</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <Mail size={18} className="auth-field-icon" />
                        <input
                            type="email"
                            placeholder="Email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <Lock size={18} className="auth-field-icon" />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="auth-eye-btn"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>

                    <button type="submit" className="btn-primary auth-submit">
                        Enter the Cosmos
                    </button>
                </form>

                <div className="auth-divider">
                    <span>or continue with</span>
                </div>

                <div className="auth-social">
                    <button className="auth-social-btn">🌐 Google</button>
                    <button className="auth-social-btn">📘 Facebook</button>
                </div>

                <p className="auth-switch">
                    Don't have an account? <Link to="/signup" className="auth-switch-link">Sign Up</Link>
                </p>
            </div>
        </div>
    );
}
