import { createContext, useContext, useState } from 'react';
import { currentUser, users } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(currentUser);
    const [isAuthenticated, setIsAuthenticated] = useState(true);

    const login = (email, password) => {
        // Simulate login — always succeeds with mock user
        setUser(currentUser);
        setIsAuthenticated(true);
        return true;
    };

    const signup = (userData) => {
        const newUser = {
            ...currentUser,
            ...userData,
            id: users.length + 1,
        };
        setUser(newUser);
        setIsAuthenticated(true);
        return true;
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};
