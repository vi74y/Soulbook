import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, LayoutGrid, Check } from 'lucide-react';
import './InvitationStudio.css';

const templates = [
    {
        id: 'celestial-navy',
        name: 'Celestial Navy',
        theme: 'navy',
        thumbnail: '/template-thumbnails/celestial-navy.svg'
    },
    {
        id: 'gold-dust',
        name: 'Gold Dust',
        theme: 'gold',
        thumbnail: '/template-thumbnails/gold-dust.svg'
    },
    {
        id: 'rose-quartz',
        name: 'Rose Quartz',
        theme: 'rose',
        thumbnail: '/template-thumbnails/rose-quartz.svg'
    },
    {
        id: 'emerald-stars',
        name: 'Emerald Stars',
        theme: 'emerald',
        thumbnail: '/template-thumbnails/emerald-stars.svg'
    }
];

export default function InvitationStudio() {
    const navigate = useNavigate();
    const [selectedTemplate, setSelectedTemplate] = useState(null);

    const handleContinue = () => {
        if (selectedTemplate) {
            navigate('/invitation-editor', { state: { template: selectedTemplate } });
        }
    };

    return (
        <div className="invitation-studio-page page-container">
            <div className="studio-header">
                <div>
                    <h2 className="studio-title gradient-text">
                        <Sparkles size={24} /> Invitation Studio
                    </h2>
                    <p className="studio-subtitle">Choose a cosmic template for your special day</p>
                </div>
            </div>

            <div className="template-grid">
                {templates.map(template => (
                    <div
                        key={template.id}
                        className={`template-card glass-card hover-lift ${selectedTemplate?.id === template.id ? 'selected' : ''}`}
                        onClick={() => setSelectedTemplate(template)}
                    >
                        <div className="template-thumbnail">
                            <img src={template.thumbnail} alt={template.name} />
                            {selectedTemplate?.id === template.id && (
                                <div className="template-selected-overlay">
                                    <div className="check-ring">
                                        <Check size={24} />
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="template-info">
                            <h3>{template.name}</h3>
                            <span className="template-theme-badge">{template.theme}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="studio-footer">
                <button
                    className="btn-primary"
                    disabled={!selectedTemplate}
                    onClick={handleContinue}
                >
                    Customize Invitation <Sparkles size={16} />
                </button>
            </div>
        </div>
    );
}
