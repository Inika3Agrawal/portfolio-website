import User from "../models/User.js";
import bcrypt from "bcrypt";
import { v2 as cloudinary } from "cloudinary";
import generateToken from "../utils/generateToken.js";

// Register new user
export const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    const imageFile = req.file;
    
    if (!name || !email || !password || !imageFile) {
        return res.json({ success: false, message: "Missing Details" });
    }
    
    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.json({ success: false, message: "User already registered" });
        }
        
        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt);
        const imageUpload = await cloudinary.uploader.upload(imageFile.path);

        const user = await User.create({
            name,
            email,
            password: hashPassword,
            image: imageUpload.secure_url
        });

        res.json({
            success: true,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                image: user.image
            },
            token: generateToken(user._id)
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Login user
export const loginUser = async (req, res) => {
    const { email, password } = req.body;
    
    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: 'Invalid email or password' });
        }

        res.json({
            success: true,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                image: user.image
            },
            token: generateToken(user._id)
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Get user data
export const getUserData = async (req, res) => {
    try {
        const user = req.user;
        res.json({ success: true, user });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Get user profile by ID (public route)
export const getUserProfile = async (req, res) => {
    try {
        const { userId } = req.params;
        const currentUserId = req.user?._id;

        const user = await User.findById(userId)
            .select('-password')
            .populate('upvoters', 'name image');

        if (!user) {
            return res.json({ success: false, message: 'User not found' });
        }

        // Check if current user has upvoted this profile
        const hasUpvoted = currentUserId ? user.upvoters.some(
            upvoter => upvoter._id.toString() === currentUserId.toString()
        ) : false;

        // Can vote if logged in and not own profile
        const canVote = currentUserId && currentUserId.toString() !== userId;

        res.json({
            success: true,
            user: {
                ...user.toObject(),
                totalUpvotes: user.upvoters.length,
                hasUpvoted,
                canVote
            }
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Update user profile
export const updateUserProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const updateData = req.body;
        const imageFile = req.file;

        // If new image is uploaded
        if (imageFile) {
            const imageUpload = await cloudinary.uploader.upload(imageFile.path);
            updateData.image = imageUpload.secure_url;
        }

        // Remove sensitive fields that shouldn't be updated via this route
        delete updateData.password;
        delete updateData.email;
        delete updateData.upvoters;

        const updatedUser = await User.findByIdAndUpdate(
            userId,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        if (!updatedUser) {
            return res.json({ success: false, message: 'User not found' });
        }

        res.json({
            success: true,
            message: 'Profile updated successfully',
            user: updatedUser
        });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Add upvote only (thumbs up button)
export const addUpvote = async (req, res) => {
    try {
        const { targetUserId } = req.body;
        const voterId = req.user._id;

        // Validation
        if (voterId.toString() === targetUserId) {
            return res.json({ success: false, message: 'Cannot upvote your own profile' });
        }

        // Check if target user exists
        const targetUser = await User.findById(targetUserId);
        if (!targetUser) {
            return res.json({ success: false, message: 'User not found' });
        }

        // Check if user has already upvoted
        const hasUpvoted = targetUser.upvoters.includes(voterId);

        if (hasUpvoted) {
            // Do nothing if already upvoted
            return res.json({
                success: true,
                message: 'Already upvoted',
                action: 'none',
                hasUpvoted: true,
                totalUpvotes: targetUser.upvoters.length
            });
        }

        // Add upvote
        await User.findByIdAndUpdate(targetUserId, {
            $addToSet: { upvoters: voterId }
        });

        // Get updated user data
        const updatedUser = await User.findById(targetUserId).select('upvoters');

        res.json({
            success: true,
            message: 'Upvoted successfully',
            action: 'added',
            hasUpvoted: true,
            totalUpvotes: updatedUser.upvoters.length
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Remove upvote (thumbs down button)
export const removeUpvote = async (req, res) => {
    try {
        const { targetUserId } = req.params;
        const voterId = req.user._id;

        // Check if target user exists
        const targetUser = await User.findById(targetUserId);
        if (!targetUser) {
            return res.json({ success: false, message: 'User not found' });
        }

        // Check if user has upvoted
        const hasUpvoted = targetUser.upvoters.includes(voterId);
        if (!hasUpvoted) {
            return res.json({ success: false, message: 'No upvote found to remove' });
        }

        // Remove upvote
        await User.findByIdAndUpdate(targetUserId, {
            $pull: { upvoters: voterId }
        });

        // Get updated count
        const updatedUser = await User.findById(targetUserId).select('upvoters');

        res.json({
            success: true,
            message: 'Upvote removed successfully',
            hasUpvoted: false,
            totalUpvotes: updatedUser.upvoters.length
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Get upvote status for a user
export const getUpvoteStatus = async (req, res) => {
    try {
        const { targetUserId } = req.params;
        const voterId = req.user._id;

        const targetUser = await User.findById(targetUserId).select('upvoters');
        if (!targetUser) {
            return res.json({ success: false, message: 'User not found' });
        }

        const hasUpvoted = targetUser.upvoters.includes(voterId);

        res.json({
            success: true,
            hasUpvoted,
            totalUpvotes: targetUser.upvoters.length,
            canVote: voterId.toString() !== targetUserId
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Get top upvoted profiles (leaderboard)
export const getTopUpvotedProfiles = async (req, res) => {
    try {
        const { limit = 10, page = 1 } = req.query;
        const skip = (page - 1) * parseInt(limit);

        // Aggregate to get users with upvote counts
        const topUsers = await User.aggregate([
            {
                $addFields: {
                    totalUpvotes: { $size: "$upvoters" }
                }
            },
            {
                $match: {
                    totalUpvotes: { $gt: 0 } // Only users with at least 1 upvote
                }
            },
            {
                $sort: {
                    totalUpvotes: -1,
                    updatedAt: -1
                }
            },
            {
                $skip: skip
            },
            {
                $limit: parseInt(limit)
            },
            {
                $project: {
                    password: 0 // Exclude password
                }
            }
        ]);

        const total = await User.countDocuments({
            $expr: { $gt: [{ $size: "$upvoters" }, 0] }
        });

        res.json({
            success: true,
            users: topUsers,
            pagination: {
                currentPage: parseInt(page),
                totalPages: Math.ceil(total / parseInt(limit)),
                totalUsers: total,
                hasNext: skip + topUsers.length < total,
                hasPrev: page > 1
            }
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Get user's upvoting activity
export const getUpvotingActivity = async (req, res) => {
    try {
        const { userId } = req.params;
        const { limit = 20, page = 1 } = req.query;
        const skip = (page - 1) * parseInt(limit);

        // Find all users that this user has upvoted
        const upvotedUsers = await User.find({
            upvoters: userId
        })
        .select('name image about totalUpvotes')
        .skip(skip)
        .limit(parseInt(limit));

        // Add upvote counts to each user
        const usersWithUpvotes = upvotedUsers.map(user => ({
            ...user.toObject(),
            totalUpvotes: user.upvoters ? user.upvoters.length : 0
        }));

        res.json({
            success: true,
            upvotedUsers: usersWithUpvotes
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// Search users
export const searchUsers = async (req, res) => {
    try {
        const { query, limit = 10, page = 1 } = req.query;
        const skip = (page - 1) * parseInt(limit);

        if (!query) {
            return res.json({ success: false, message: 'Search query is required' });
        }

        // Search in name, email, and skills
        const users = await User.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { email: { $regex: query, $options: 'i' } },
                { about: { $regex: query, $options: 'i' } },
                { 'skills.items': { $regex: query, $options: 'i' } }
            ]
        })
        .select('-password')
        .skip(skip)
        .limit(parseInt(limit));

        // Add upvote counts
        const usersWithUpvotes = users.map(user => ({
            ...user.toObject(),
            totalUpvotes: user.upvoters ? user.upvoters.length : 0
        }));

        res.json({
            success: true,
            users: usersWithUpvotes
        });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};
