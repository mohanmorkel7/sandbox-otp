import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

export const useLoginStatus = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true); // Initialize loading to true
    const timeoutDuration = 15 * 60 * 1000; // 15 minutes
    const router = useRouter(); // Initialize router
    const { asPath,query } = router;

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userInfo = localStorage.getItem('user');
        console.log("URL");
        console.log(asPath)
        if (token && userInfo) {
            setUser(JSON.parse(userInfo));
            setToken(token);
            setIsLoggedIn(true);
        } else {
            clearLocalStorage();
        }

        setLoading(false);

        // Set up session timeout
        let timeoutId;
        const resetTimeout = () => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(logout, timeoutDuration);
        };

        // Listen for user activity
        window.addEventListener('mousemove', resetTimeout);
        window.addEventListener('keydown', resetTimeout);

        return () => {
            clearTimeout(timeoutId);
            window.removeEventListener('mousemove', resetTimeout);
            window.removeEventListener('keydown', resetTimeout);
        };
    }, [isLoggedIn]);

    const login = (user, token) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        setUser(user);
        setToken(token);
        setIsLoggedIn(true);    
    };

    const logout = () => {
        clearLocalStorage();
        setUser(null);
        setToken(null);
        setIsLoggedIn(false); // Set to false on logout
    };

    const clearLocalStorage = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        if (asPath.includes("sandbox")){
            router.push('/login');
        }
        

    };

    return { isLoggedIn, user, token, loading, login, logout };
};

