import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Feed from './pages/Feed';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Discover from './pages/Discover';
import Horoscope from './pages/Horoscope';
import Messages from './pages/Messages';
import InvitationStudio from './pages/InvitationStudio';
import InvitationEditor from './components/InvitationEditor';
import './App.css';

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';
  const isMessagesPage = location.pathname === '/messages';

  return (
    <>
      <Navbar
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
      />
      {!isAuthPage && (
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      )}
      <main
        className={`main-content ${isAuthPage ? 'auth-layout' : ''} ${isMessagesPage ? 'messages-layout' : ''}`}
      >
        <Routes>
          <Route path="/" element={<Feed />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/horoscope" element={<Horoscope />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/invitation-studio" element={<InvitationStudio />} />
          <Route path="/invitation-editor" element={<InvitationEditor />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </BrowserRouter>
  );
}
