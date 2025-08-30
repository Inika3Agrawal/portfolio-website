import React, { useState, useEffect, useContext } from 'react'
import { X, User, Shield, Globe, ChevronRight, Eye, EyeOff } from "lucide-react";
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AppContext } from '../../context/AppContext.jsx';

const UserLogin = () => {
  const navigate = useNavigate();
  const [state, setState] = useState("Login");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [image, setImage] = useState(false);
  const [isTextDataSubmitted, setIsTextDataSubmitted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { backendUrl, setUserToken, setUserData } = useContext(AppContext);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    setShowModal(true);
    
    return () => {
      document.body.style.overflow = 'unset';
    }
  }, []);

  // Validation function
  const validateForm = () => {
    if (state === 'Login') {
      if (!email.trim() || !password.trim()) {
        toast.error('Please fill in all fields');
        return false;
      }
    } else {
      if (!isTextDataSubmitted) {
        if (!name.trim() || !email.trim() || !password.trim()) {
          toast.error('Please fill in all fields');
          return false;
        }
        if (password.length < 6) {
          toast.error('Password must be at least 6 characters');
          return false;
        }
      } else {
        if (!image) {
          toast.error('Please upload a profile picture');
          return false;
        }
      }
    }
    return true;
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    // For Sign Up - handle two-step process
    if (state === 'Sign Up' && !isTextDataSubmitted) {
      setIsTextDataSubmitted(true);
      setIsLoading(false);
      return;
    }

    try {
      if (state === "Login") {
        // Login API call
        const { data } = await axios.post(
          backendUrl + '/api/user/login',
          { email, password }
        );
        
        if (data.success) {
          setUserData(data.user);
          setUserToken(data.token);
          localStorage.setItem('userToken', data.token);
          toast.success('Login successful!');
          navigate('/home');
        } else {
          toast.error(data.message);
        }
      } else {
        // Register API call
        const formData = new FormData();
        formData.append('name', name);
        formData.append('password', password);
        formData.append('email', email);
        formData.append('image', image);

        const { data } = await axios.post(
          backendUrl + '/api/user/register',
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );

        if (data.success) {
          setUserData(data.user);
          setUserToken(data.token);
          localStorage.setItem('userToken', data.token);
          toast.success('Account created successfully!');
          navigate('/home');
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      toast.error(error.response?.data?.message || error.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  // Reset form when switching between login/signup
  const switchState = (newState) => {
    setState(newState);
    setIsTextDataSubmitted(false);
    setName("");
    setEmail("");
    setPassword("");
    setImage(false);
  };

  return (
    <div className={`fixed inset-0 z-50 flex transition-all duration-700 ease-out ${showModal ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Left Panel - Portfolio Branding */}
      <div className="w-1/2 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden flex flex-col justify-center items-center text-white">
        
        {/* Geometric background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-40 h-40 border border-white/20 rounded-lg transform rotate-12 animate-pulse"></div>
          <div className="absolute bottom-32 right-24 w-32 h-32 border border-white/20 rounded-lg transform -rotate-12 animate-pulse"></div>
          <div className="absolute top-1/2 left-10 w-24 h-24 border border-white/20 rounded-lg transform rotate-45 animate-pulse"></div>
        </div>

        {/* Main branding content */}
        <div className={`relative z-10 text-center px-12 transition-all duration-1000 delay-300 ${showModal ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          
          {/* Logo and brand name */}
          <div className="mb-12">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl mx-auto mb-6 flex items-center justify-center transform hover:scale-110 transition-transform duration-300">
              <Globe className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-white via-blue-100 to-indigo-200 bg-clip-text text-transparent">
              CareerForge
            </h1>
            <p className="text-xl text-blue-200 font-light">Professional Growth Platform</p>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 mx-auto mt-4 rounded-full"></div>
          </div>

          {/* Feature highlights */}
          <div className={`space-y-8 transition-all duration-1000 delay-500 ${showModal ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm group-hover:bg-white/20 transition-all duration-300">
                <User className="w-6 h-6 text-blue-300" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-white">Talent Showcase</h3>
                <p className="text-blue-200 text-sm">Build and showcase your portfolio</p>
              </div>
              <ChevronRight className="w-5 h-5 text-blue-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
            </div>

            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm group-hover:bg-white/20 transition-all duration-300">
                <Shield className="w-6 h-6 text-indigo-300" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-white">Peer Recognition</h3>
                <p className="text-blue-200 text-sm">Get upvoted by the community</p>
              </div>
              <ChevronRight className="w-5 h-5 text-indigo-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
            </div>

            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm group-hover:bg-white/20 transition-all duration-300">
                <Globe className="w-6 h-6 text-purple-300" />
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-white">Global Network</h3>
                <p className="text-blue-200 text-sm">Connect with professionals worldwide</p>
              </div>
              <ChevronRight className="w-5 h-5 text-purple-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
            </div>
          </div>

          {/* Bottom tagline */}
          <div className={`mt-16 transition-all duration-1000 delay-700 ${showModal ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <p className="text-blue-100 italic text-lg font-light leading-relaxed">
              "Empowering careers, connecting futures"
            </p>
          </div>
        </div>

        {/* Subtle bottom overlay */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/30 to-transparent"></div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-1/2 bg-white flex items-center justify-center relative">
        <div className={`w-full max-w-lg p-10 transition-all duration-700 delay-400 ${showModal ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}>

          {/* Form Header */}
          <div className={`text-center mb-10 transition-all duration-800 delay-600 ${showModal ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
            <h2 className='text-3xl text-gray-800 font-bold mb-3'>
              {state === 'Login' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className='text-gray-600 text-lg'>
              {state === 'Login' ? 'Sign in to access your dashboard' : 'Join our professional community'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={onSubmitHandler} className="space-y-6">
            {state === 'Sign Up' && isTextDataSubmitted ? (
              /* Image Upload Step */
              <div className={`flex flex-col items-center gap-8 transition-all duration-600 ${isTextDataSubmitted ? 'animate-fadeIn' : ''}`}>
                <label htmlFor="image" className="cursor-pointer group">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-gray-300 group-hover:border-blue-400 transition-all duration-300 flex items-center justify-center bg-gray-50 group-hover:bg-blue-50 overflow-hidden">
                      {image ? (
                        <img 
                          className='w-full h-full object-cover rounded-2xl' 
                          src={URL.createObjectURL(image)} 
                          alt="Profile" 
                        />
                      ) : (
                        <div className="text-center">
                          <User className="w-12 h-12 text-gray-400 group-hover:text-blue-500 transition-colors duration-300 mx-auto mb-2" />
                          <p className="text-sm text-gray-500 group-hover:text-blue-600 transition-colors duration-300">Click to upload</p>
                        </div>
                      )}
                    </div>
                  </div>
                  <input 
                    onChange={e => setImage(e.target.files[0])} 
                    type="file" 
                    id="image" 
                    hidden 
                    accept="image/*" 
                  />
                </label>
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">Upload Profile Picture</h3>
                  <p className="text-gray-600 text-sm">Choose a professional photo for your profile</p>
                </div>
              </div>
            ) : (
              /* Text Input Fields */
              <div className="space-y-5">
                {state !== 'Login' && (
                  <div className={`transition-all duration-600 delay-700 ${showModal ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input 
                      className='w-full outline-none text-gray-800 bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:bg-white transition-all duration-300 placeholder-gray-400 text-base'
                      onChange={e => setName(e.target.value)}
                      value={name}
                      type="text"
                      placeholder="Enter your full name"
                      required 
                    />
                  </div>
                )}

                <div className={`transition-all duration-600 delay-800 ${showModal ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input 
                    className='w-full outline-none text-gray-800 bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:bg-white transition-all duration-300 placeholder-gray-400 text-base'
                    onChange={e => setEmail(e.target.value)}
                    value={email}
                    type="email"
                    placeholder="Enter your email address"
                    required 
                  />
                </div>

                <div className={`transition-all duration-600 delay-900 ${showModal ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <div className="relative">
                    <input 
                      className='w-full outline-none text-gray-800 bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 pr-12 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 focus:bg-white transition-all duration-300 placeholder-gray-400 text-base'
                      onChange={e => setPassword(e.target.value)}
                      value={password}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      required 
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors duration-200 p-1"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {state === 'Login' && (
              <div className={`flex justify-between items-center transition-all duration-600 delay-1000 ${showModal ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500" />
                  <span className="text-sm text-gray-600">Remember me</span>
                </label>
                <button type="button" className='text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200'>
                  Forgot password?
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 rounded-xl font-semibold text-base transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-lg hover:shadow-xl disabled:cursor-not-allowed transition-all duration-600 delay-1100 ${showModal ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </div>
              ) : (
                state === 'Login' ? 'Sign In' : isTextDataSubmitted ? 'Create Account' : 'Continue'
              )}
            </button>

            {/* Toggle between Login/Signup */}
            <div className={`text-center transition-all duration-600 delay-1200 ${showModal ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              {state === 'Login'
                ? <p className='text-gray-600'>Don't have an account? <span className='text-blue-600 cursor-pointer hover:text-blue-800 font-semibold transition-colors duration-200 hover:underline' onClick={() => switchState('Sign Up')}>Create Account</span></p>
                : <p className='text-gray-600'>Already have an account? <span className='text-blue-600 cursor-pointer hover:text-blue-800 font-semibold transition-colors duration-200 hover:underline' onClick={() => switchState('Login')}>Sign In</span></p>
              }
            </div>

            {/* Social Login Options - Only for Login */}
            {state === 'Login' && (
              <div className={`pt-6 border-t border-gray-200 transition-all duration-600 delay-1300 ${showModal ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                <p className="text-center text-sm text-gray-500 mb-4">Or continue with</p>
                <div className="flex space-x-3">
                  <button type="button" className="flex-1 border border-gray-200 rounded-lg py-3 hover:bg-gray-50 transition-colors duration-200 font-medium text-gray-700">
                    Google
                  </button>
                  <button type="button" className="flex-1 border border-gray-200 rounded-lg py-3 hover:bg-gray-50 transition-colors duration-200 font-medium text-gray-700">
                    LinkedIn
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>
     
    </div>
  );
};

export default UserLogin;