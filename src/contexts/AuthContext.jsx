import React, { createContext, useContext, useState, useEffect } from 'react';
import { account } from '../lib/appwrite';
import { AppwriteException } from 'appwrite';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        account.get()
            .then(user => setCurrentUser(user))
            .catch(() => setCurrentUser(null))
            .finally(() => setLoading(false));
    }, []);

    const login = async (email, password) => {
        await account.createEmailPasswordSession(email, password);
        const user = await account.get();
        setCurrentUser(user);
        return user;
    };

    const logout = async () => {
        await account.deleteSession('current');
        setCurrentUser(null);
    };

    return (
        <AuthContext.Provider value={{ currentUser, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
