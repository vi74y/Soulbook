import { useState } from 'react';
import { Send, Phone, Video, MoreVertical, ArrowLeft, Search } from 'lucide-react';
import { messages as allConversations, getUserById, zodiacSigns } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import './Messages.css';

export default function Messages() {
    const { user } = useAuth();
    const [selectedConvo, setSelectedConvo] = useState(null);
    const [newMessage, setNewMessage] = useState('');

    const handleSend = () => {
        if (!newMessage.trim()) return;
        setNewMessage('');
    };

    const selectedConvoData = allConversations.find(c => c.id === selectedConvo);
    const chatUser = selectedConvoData ? getUserById(selectedConvoData.withUserId) : null;
    const chatZodiac = chatUser ? zodiacSigns.find(z => z.name === chatUser.zodiac) : null;

    return (
        <div className="messages-page">
            {/* Conversations list  */}
            <div className={`messages-list ${selectedConvo ? 'hide-mobile' : ''}`}>
                <div className="messages-list-header">
                    <h2>Messages</h2>
                    <div className="messages-search">
                        <Search size={16} />
                        <input placeholder="Search conversations..." />
                    </div>
                </div>

                <div className="conversations">
                    {allConversations.map(convo => {
                        const convoUser = getUserById(convo.withUserId);
                        const convoZodiac = zodiacSigns.find(z => z.name === convoUser?.zodiac);
                        return (
                            <div
                                key={convo.id}
                                className={`convo-item ${selectedConvo === convo.id ? 'active' : ''} ${convo.unread > 0 ? 'unread' : ''}`}
                                onClick={() => setSelectedConvo(convo.id)}
                            >
                                <div className="convo-avatar-wrapper">
                                    <img src={convoUser?.avatar} alt={convoUser?.name} className="convo-avatar" />
                                    {convoUser?.isOnline && <span className="convo-online" />}
                                    <span className="convo-zodiac">{convoZodiac?.symbol}</span>
                                </div>
                                <div className="convo-info">
                                    <div className="convo-top-row">
                                        <span className="convo-name">{convoUser?.name}</span>
                                        <span className="convo-time">{convo.lastTime}</span>
                                    </div>
                                    <div className="convo-bottom-row">
                                        <span className="convo-last-message">{convo.lastMessage}</span>
                                        {convo.unread > 0 && (
                                            <span className="convo-unread-badge">{convo.unread}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Chat window */}
            <div className={`chat-window ${!selectedConvo ? 'hide-mobile' : ''}`}>
                {selectedConvo && selectedConvoData ? (
                    <>
                        <div className="chat-header">
                            <button className="chat-back btn-icon" onClick={() => setSelectedConvo(null)}>
                                <ArrowLeft size={20} />
                            </button>
                            <div className="chat-header-user">
                                <img src={chatUser?.avatar} alt={chatUser?.name} className="chat-header-avatar" />
                                <div>
                                    <h4>{chatUser?.name}</h4>
                                    <span className="chat-header-zodiac">
                                        {chatZodiac?.symbol} {chatUser?.zodiac}
                                        {chatUser?.isOnline && <span className="chat-header-online"> • Online</span>}
                                    </span>
                                </div>
                            </div>
                            <div className="chat-header-actions">
                                <button className="btn-icon"><Phone size={18} /></button>
                                <button className="btn-icon"><Video size={18} /></button>
                                <button className="btn-icon"><MoreVertical size={18} /></button>
                            </div>
                        </div>

                        <div className="chat-messages">
                            {selectedConvoData.messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`chat-bubble ${msg.from === user?.id ? 'mine' : 'theirs'}`}
                                >
                                    <p>{msg.text}</p>
                                    <span className="chat-bubble-time">{msg.time}</span>
                                </div>
                            ))}
                        </div>

                        <div className="chat-input-area">
                            <input
                                type="text"
                                placeholder="Type a message..."
                                value={newMessage}
                                onChange={e => setNewMessage(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSend()}
                                className="chat-input"
                            />
                            <button className="chat-send-btn" onClick={handleSend}>
                                <Send size={20} />
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="chat-empty">
                        <div className="chat-empty-icon">💬</div>
                        <h3>Select a conversation</h3>
                        <p>Choose a cosmic connection to start chatting</p>
                    </div>
                )}
            </div>
        </div>
    );
}
