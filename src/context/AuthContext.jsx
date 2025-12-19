import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for persisted user
        const storedUser = localStorage.getItem('switch_it_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (email, password) => {
        // Mock login logic
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email === 'demo@example.com' && password === 'password') {
                    const mockUser = { id: 1, name: 'Demo User', email: email, avatar: 'https://ui-avatars.com/api/?name=Demo+User' };
                    setUser(mockUser);
                    localStorage.setItem('switch_it_user', JSON.stringify(mockUser));
                    resolve(mockUser);
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 1000);
        });
    };

    const register = (name, email, password) => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const mockUser = { id: Date.now(), name, email, avatar: `https://ui-avatars.com/api/?name=${name}` };
                setUser(mockUser);
                localStorage.setItem('switch_it_user', JSON.stringify(mockUser));
                resolve(mockUser);
            }, 1000);
        });
    }

    const logout = () => {
        setUser(null);
        localStorage.removeItem('switch_it_user');
    };

    const value = {
        user,
        login,
        register,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
