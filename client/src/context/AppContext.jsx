import React from 'react'
import { useState, useEffect } from 'react';
import { createContext } from 'react';
import axios from 'axios'
import {toast} from 'react-toastify'

export const AppContext = createContext();

export const AppContextProvider = (props) => {
    const backendUrl = import.meta.env.VITE_BACKEND_URL
  
    const [searchFilter, setSearchFilter] = useState("");
    const [isSearched, setIsSearched] = useState(false);
    
    const [userToken, setUserToken] = useState(localStorage.getItem('userToken') || null);
    const [userData, setUserData] = useState(null);
    
    // Upvote related state
    const [leaderboardData, setLeaderboardData] = useState([]);
    const [loadingUpvote, setLoadingUpvote] = useState(false);

    // Fetch user data
    const fetchUserData = async () => {
        try {
            const { data } = await axios.get(
                backendUrl + '/api/user/profile',
                { headers: { Authorization: `Bearer ${userToken}` } }
            );
            if (data.success) {
                setUserData(data.user);
            } else {
                toast.error(data.message);
            }
        } catch (error) { 
            toast.error(error.message);
        }
    };

    // Get user profile with upvote info
    const getUserProfile = async (userId) => {
        try {
            const headers = userToken ? { Authorization: `Bearer ${userToken}` } : {};
            const { data } = await axios.get(
                `${backendUrl}/api/user/profile/${userId}`,
                { headers }
            );
            return data;
        } catch (error) {
            toast.error(error.message);
            return { success: false, message: error.message };
        }
    };

    // Add upvote (thumbs up button)
    const addUpvote = async (targetUserId) => {
        if (!userToken) {
            toast.error('Please login to upvote');
            return { success: false };
        }

        if (loadingUpvote) return { success: false };
        
        setLoadingUpvote(true);
        try {
            const { data } = await axios.post(
                `${backendUrl}/api/user/upvote`,
                { targetUserId },
                { headers: { Authorization: `Bearer ${userToken}` } }
            );

            if (data.success) {
                if (data.action === 'added') {
                    toast.success('Profile upvoted!');
                } else if (data.action === 'none') {
                    // Already upvoted - do nothing, no toast needed
                }
                return data;
            } else {
                toast.error(data.message);
                return data;
            }
        } catch (error) {
            toast.error(error.message);
            return { success: false, message: error.message };
        } finally {
            setLoadingUpvote(false);
        }
    };

    // Remove upvote (thumbs down button)
    const removeUpvote = async (targetUserId) => {
        if (!userToken) {
            toast.error('Please login first');
            return { success: false };
        }

        if (loadingUpvote) return { success: false };
        
        setLoadingUpvote(true);
        try {
            const { data } = await axios.delete(
                `${backendUrl}/api/user/upvote/${targetUserId}`,
                { headers: { Authorization: `Bearer ${userToken}` } }
            );

            if (data.success) {
                toast.success('Upvote removed');
                return data;
            } else {
                toast.error(data.message);
                return data;
            }
        } catch (error) {
            toast.error(error.message);
            return { success: false, message: error.message };
        } finally {
            setLoadingUpvote(false);
        }
    };

    // Get upvote status
    const getUpvoteStatus = async (targetUserId) => {
        if (!userToken) return { success: false };
        
        try {
            const { data } = await axios.get(
                `${backendUrl}/api/user/upvote/${targetUserId}`,
                { headers: { Authorization: `Bearer ${userToken}` } }
            );
            return data;
        } catch (error) {
            console.error('Error getting upvote status:', error);
            return { success: false };
        }
    };

    // Fetch leaderboard
    const fetchLeaderboard = async (page = 1, limit = 10) => {
        try {
            const { data } = await axios.get(
                `${backendUrl}/api/user/leaderboard?page=${page}&limit=${limit}`
            );
            
            if (data.success) {
                setLeaderboardData(data.users);
                return data;
            } else {
                toast.error(data.message);
                return data;
            }
        } catch (error) {
            toast.error(error.message);
            return { success: false, message: error.message };
        }
    };

    // Search users
    const searchUsers = async (query, page = 1, limit = 10) => {
        try {
            const { data } = await axios.get(
                `${backendUrl}/api/user/search?query=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
            );
            return data;
        } catch (error) {
            toast.error(error.message);
            return { success: false, message: error.message };
        }
    };

    // Login function (you might already have this)
    const loginUser = async (email, password) => {
        try {
            const { data } = await axios.post(`${backendUrl}/api/user/login`, {
                email,
                password
            });

            if (data.success) {
                setUserToken(data.token);
                localStorage.setItem('userToken', data.token);
                setUserData(data.user);
                toast.success('Login successful!');
                return data;
            } else {
                toast.error(data.message);
                return data;
            }
        } catch (error) {
            toast.error(error.message);
            return { success: false, message: error.message };
        }
    };

    // Logout function
    const logoutUser = () => {
        setUserToken(null);
        setUserData(null);
        localStorage.removeItem('userToken');
        toast.success('Logged out successfully');
    };

    // Update user profile
    const updateUserProfile = async (profileData, imageFile = null) => {
        if (!userToken) {
            toast.error('Please login first');
            return { success: false };
        }

        try {
            const formData = new FormData();
            
            // Add all profile data to formData
            Object.keys(profileData).forEach(key => {
                if (profileData[key] !== null && profileData[key] !== undefined) {
                    if (Array.isArray(profileData[key]) || typeof profileData[key] === 'object') {
                        formData.append(key, JSON.stringify(profileData[key]));
                    } else {
                        formData.append(key, profileData[key]);
                    }
                }
            });

            // Add image if provided
            if (imageFile) {
                formData.append('image', imageFile);
            }

            const { data } = await axios.put(
                `${backendUrl}/api/user/profile`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${userToken}`,
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            if (data.success) {
                setUserData(data.user);
                toast.success('Profile updated successfully!');
                return data;
            } else {
                toast.error(data.message);
                return data;
            }
        } catch (error) {
            toast.error(error.message);
            return { success: false, message: error.message };
        }
    };

    // Load user token on app start
    useEffect(() => {
        const storedToken = localStorage.getItem('userToken');
        if (storedToken) {
            setUserToken(storedToken);
        }
    }, []);

    // Fetch user data when token changes
    useEffect(() => {
        if (userToken) {
            fetchUserData();
        }
    }, [userToken]);

    const value = {
        // Existing state
        searchFilter,
        setSearchFilter,
        isSearched,
        setIsSearched,
        
        // User authentication
        userToken,
        setUserToken,
        userData,
        setUserData,
        loginUser,
        logoutUser,
        
        // Profile functions
        fetchUserData,
        getUserProfile,
        updateUserProfile,
        
        // Upvote functions
        addUpvote,
        removeUpvote,
        getUpvoteStatus,
        loadingUpvote,
        
        // Leaderboard and search
        leaderboardData,
        fetchLeaderboard,
        searchUsers,
        
        // Backend URL
        backendUrl
    };

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};