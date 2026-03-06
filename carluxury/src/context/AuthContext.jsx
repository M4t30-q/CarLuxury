import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    useEffect(() => {
        const savedToken = localStorage.getItem('token');
        const savedUser = JSON.parse(localStorage.getItem('user'));

        if (savedToken && savedUser) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setUser(savedUser);
            // Optional: verify token validity with /me
            api.get('/auth/me')
                .then(res => setUser(res.data))
                .catch(() => logout())
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = (token, userData) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const isAdmin = () => user?.role === 'admin';
    const isClient = () => user?.role === 'client';
    const isGuest = () => user?.role === 'guest';

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, isAdmin, isClient, isGuest }}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
