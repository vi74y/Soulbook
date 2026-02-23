import React from 'react';
import './InvitationCard.css';

export default function InvitationCard({ template, details }) {
    if (!template || !details) return null;

    return (
        <div className={`preview-card theme-${template.theme}`}>
            <div className="preview-decorative-top"></div>
            <div className="preview-content">
                <div className="preview-intro">Together with their families</div>
                <h1 className="preview-names">
                    <span>{details.bride}</span>
                    <span className="preview-amp">&</span>
                    <span>{details.groom}</span>
                </h1>
                <p className="preview-message">{details.message}</p>
                <div className="preview-datetime">
                    <div className="preview-date">
                        {new Date(details.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </div>
                    <div className="preview-time">{details.time} onwards</div>
                </div>
                <div className="preview-venue">{details.venue}</div>

                {/* RSVP Mock UI */}
                <div className="preview-rsvp-mock">
                    <h4>Kindly RSVP</h4>
                    <div className="rsvp-buttons-mock">
                        <button className="rsvp-btn yes">Coming</button>
                        <button className="rsvp-btn maybe">Maybe</button>
                        <button className="rsvp-btn no">Not Coming</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
