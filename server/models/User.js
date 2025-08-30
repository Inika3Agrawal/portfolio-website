import mongoose from "mongoose";

// ----------- Education -----------
const educationSchema = new mongoose.Schema({
  educationTitle: { type: String, required: true },  // e.g., B.Tech Computer Science
  schoolName: { type: String, required: true },      // e.g., NSUT
  fromYear: { type: String },                        
  toYear: { type: String },
  grade: { type: String }
}, { _id: false });

// ----------- Experience -----------
const experienceSchema = new mongoose.Schema({
  company: { type: String, required: true },
  location: { type: String },
  role: { type: String, required: true },
  period: { type: String }, // e.g., "May 2025 - July 2025"
  description: { type: String },
  current: { type: Boolean, default: false }
}, { _id: false });

// ----------- Projects -----------
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  tech: [String],    // array of technologies
  category: String   // e.g., "Frontend", "Machine Learning"
}, { _id: false });

// ----------- Skills -----------
const skillsSchema = new mongoose.Schema({
  category: { type: String, required: true }, // e.g., Programming Languages
  items: [String] // e.g., ["C", "C++", "Python"]
}, { _id: false });

// ----------- Achievements -----------
const achievementSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date }
}, { _id: false });

// ----------- Certifications -----------
const certificationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  issuer: { type: String },
  issueDate: { type: Date },
  certificateLink: { type: String }
}, { _id: false });

// ----------- Main User Schema -----------
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  image: { type: String }, // profile image URL

  about: { type: String },
  linkedin: { type: String },
  github: { type: String },
  contact: { type: String },

  education: [educationSchema],
  experiences: [experienceSchema],
  projects: [projectSchema],
  skills: [skillsSchema],
  achievements: [achievementSchema],
  certifications: [certificationSchema],

  // ⭐ Upvote system
  upvoters: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;

