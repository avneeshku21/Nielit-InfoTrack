import axios from 'axios';
import React, { createContext, useEffect, useState, useContext } from 'react';
import { API_URL } from '../config/api.js';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [courses, setCourses] = useState(null);
    const [profile, setProfile] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/api/users/myProfile`, {
                    withCredentials: true,
                    headers: { 'Content-Type': 'application/json' }
                });
                setProfile(data);
                setIsAuthenticated(true);
            } catch (error) {
                setIsAuthenticated(false);
                setProfile(null);
            }
        };

        const fetchCourses = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/api/courses/allcourses`);
                setCourses(data);
            } catch (error) {
                setCourses([]);
            }
        };

        const fetchData = async () => {
            setLoading(true);
            await Promise.all([fetchProfile(), fetchCourses()]);
            setLoading(false);
        };

        fetchData();
    }, []);

    return (
        <AuthContext.Provider value={{ courses, profile, isAuthenticated, loading, setProfile, setIsAuthenticated, setCourses }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
