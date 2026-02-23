import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowLeft, Users, Send, CheckCircle2 } from 'lucide-react';
import { users } from '../data/mockData';
import './InvitationEditor.css';
import InvitationCard from './InvitationCard';

export default function InvitationEditor() {
    const location = useLocation();
    const navigate = useNavigate();
    const template = location.state?.template;

    if (!template) {
        navigate('/invitation-studio');
        return null;
    }

    const [details, setDetails] = useState({
        bride: 'Priya Sharma',
        groom: 'Rahul Kumar',
        date: '2026-12-15',
        time: '19:00',
        venue: 'The Grand Palace, Mumbai',
        message: 'Join us as we celebrate our love and begin our new journey together.'
    });

    const [selectedCircles, setSelectedCircles] = useState({
        friends: true,
        family: false,
        colleagues: false
    });

    const [isSent, setIsSent] = useState(false);

    const handleSend = () => {
        const newInvitation = {
            id: Date.now(),
            template,
            details,
            selectedCircles,
            sentAt: new Date().toISOString()
        };

        // Persist to localStorage
        const existingInvites = JSON.parse(localStorage.getItem('sent_invitations') || '[]');
        localStorage.setItem('sent_invitations', JSON.stringify([newInvitation, ...existingInvites]));

        setIsSent(true);
        setTimeout(() => {
            navigate('/', {
                state: { invitation: newInvitation }
            });
        }, 2000);
    };

    return (
        <div className="invitation-editor-page page-container">
            <div className="editor-header">
                <button className="btn-icon" onClick={() => navigate('/invitation-studio')}>
                    <ArrowLeft size={20} />
                </button>
                <h2 className="editor-title gradient-text">
                    Customizing {template.name}
                </h2>
                <button
                    className="btn-primary"
                    onClick={handleSend}
                    disabled={isSent || !Object.values(selectedCircles).some(Boolean)}
                >
                    {isSent ? <><CheckCircle2 size={16} /> Sent Successfully</> : <><Send size={16} /> Send Invites</>}
                </button>
            </div>

            <div className="editor-layout">
                {/* Left Column: Form & Audience */}
                <div className="editor-sidebar">
                    <div className="editor-section editor-form glass-card">
                        <h3>Event Details</h3>
                        <div className="form-group">
                            <label>Bride's Name</label>
                            <input
                                type="text"
                                className="form-input"
                                value={details.bride}
                                onChange={e => setDetails({ ...details, bride: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label>Groom's Name</label>
                            <input
                                type="text"
                                className="form-input"
                                value={details.groom}
                                onChange={e => setDetails({ ...details, groom: e.target.value })}
                            />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Date</label>
                                <input
                                    type="date"
                                    className="form-input"
                                    value={details.date}
                                    onChange={e => setDetails({ ...details, date: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Time</label>
                                <input
                                    type="time"
                                    className="form-input"
                                    value={details.time}
                                    onChange={e => setDetails({ ...details, time: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Venue</label>
                            <input
                                type="text"
                                className="form-input"
                                value={details.venue}
                                onChange={e => setDetails({ ...details, venue: e.target.value })}
                            />
                        </div>
                        <div className="form-group">
                            <label>Personal Message</label>
                            <textarea
                                className="form-input"
                                rows="3"
                                value={details.message}
                                onChange={e => setDetails({ ...details, message: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="editor-section editor-audience glass-card">
                        <h3>Select Audience</h3>
                        <p className="audience-desc">Who would you like to invite to your celebration?</p>

                        <div className="audience-circles">
                            <label className={`circle-item ${selectedCircles.friends ? 'selected' : ''}`}>
                                <input
                                    type="checkbox"
                                    checked={selectedCircles.friends}
                                    onChange={e => setSelectedCircles({ ...selectedCircles, friends: e.target.checked })}
                                />
                                <div className="circle-info">
                                    <h4><Users size={16} /> Friends Circle</h4>
                                    <span>142 members</span>
                                </div>
                            </label>

                            <label className={`circle-item ${selectedCircles.family ? 'selected' : ''}`}>
                                <input
                                    type="checkbox"
                                    checked={selectedCircles.family}
                                    onChange={e => setSelectedCircles({ ...selectedCircles, family: e.target.checked })}
                                />
                                <div className="circle-info">
                                    <h4><Users size={16} /> Family & Relatives</h4>
                                    <span>58 members</span>
                                </div>
                            </label>

                            <label className={`circle-item ${selectedCircles.colleagues ? 'selected' : ''}`}>
                                <input
                                    type="checkbox"
                                    checked={selectedCircles.colleagues}
                                    onChange={e => setSelectedCircles({ ...selectedCircles, colleagues: e.target.checked })}
                                />
                                <div className="circle-info">
                                    <h4><Users size={16} /> Colleagues</h4>
                                    <span>34 members</span>
                                </div>
                            </label>
                        </div>

                        <div className="audience-summary">
                            Total Invites: <strong>
                                {(selectedCircles.friends ? 142 : 0) +
                                    (selectedCircles.family ? 58 : 0) +
                                    (selectedCircles.colleagues ? 34 : 0)}
                            </strong>
                        </div>
                    </div>
                </div>

                {/* Right Column: Live Preview */}
                <div className="editor-section editor-preview">
                    <InvitationCard template={template} details={details} />
                </div>
            </div>
        </div>
    );
}
