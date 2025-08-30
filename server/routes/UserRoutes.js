
import express from 'express';
import multer from 'multer';

import {
    registerUser,
    loginUser,
    getUserData,
    getUserProfile,
    updateUserProfile,
    addUpvote,
    removeUpvote,
    getUpvoteStatus,
    getTopUpvotedProfiles,
    getUpvotingActivity,
    searchUsers
} from '../controllers/UserController.js';
import { protectUser } from '../middlewares/Authentication.js'; // Your auth middleware

const router = express.Router();

// Multer configuration for image uploads
const storage = multer.diskStorage({
    filename: function (req, file, callback) {
        callback(null, Date.now() + file.originalname);
    }
});
const upload = multer({ storage });

// ----------- AUTH ROUTES -----------
router.post('/register', upload.single('image'), registerUser);
router.post('/login', loginUser);
router.get('/profile', protectUser, getUserData);

// ----------- PROFILE ROUTES -----------
router.get('/profile/:userId', getUserProfile); // Public route
router.put('/profile', protectUser, upload.single('image'), updateUserProfile);
router.get('/search', searchUsers); // Public search

// ----------- UPVOTE ROUTES -----------
// Add upvote only (thumbs up button)
router.post('/upvote', protectUser, addUpvote);

// Remove upvote (thumbs down button) 
router.delete('/upvote/:targetUserId', protectUser, removeUpvote);

// Get upvote status for a specific user
router.get('/upvote/:targetUserId', protectUser, getUpvoteStatus);

// Get leaderboard (top upvoted profiles)
router.get('/leaderboard', getTopUpvotedProfiles);

// Get user's upvoting activity
router.get('/activity/:userId', getUpvotingActivity);

export default router;