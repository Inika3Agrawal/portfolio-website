// Updated Vote Schema - Only upvotes
import mongoose from "mongoose";

const upvoteSchema = new mongoose.Schema({
upvoterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  targetUserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
  // Removed upvoteType - existence of record = upvote
}, {
  timestamps: true
});

// Compound unique index to prevent duplicate votes
upvoteSchema.index({ upvoterId: 1, targetUserId: 1 }, { unique: true });
upvoteSchema.index({ targetUserId: 1 });
upvoteSchema.index({ upvoterId: 1, createdAt: -1 });

// Prevent self-voting
upvoteSchema.pre('save', function(next) {
  if (this.voterId.toString() === this.targetUserId.toString()) {
    return next(new Error('Users cannot vote on their own portfolio'));
  }
  next();
});


const Upvotes = mongoose.model("Upvotes", upvoteSchema);

export default Upvotes;