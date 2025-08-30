import React, { useContext } from 'react'
import { useState, useRef } from 'react';
import { FaSearch } from 'react-icons/fa'
import { AppContext } from '../context/AppContext';
import { ThumbsUp, ThumbsDown, Bell } from 'lucide-react';
import { useNavigate } from 'react-router';
const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [upvotes, setUpvotes] = useState(0);
  const [isUpvoted, setIsUpvoted] = useState(false);
  const titleRef = useRef(null);
  const { setSearchFilter, setIsSearched } = useContext(AppContext);
  const navigate = useNavigate();
  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    // const element = document.getElementById(sectionId);
    // if (element) {
    //   element.scrollIntoView({ behavior: 'smooth' });
    // }
  };
  const onSearch = () => {
    setSearchFilter(
      titleRef.current.value,
    )
    setIsSearched(true);
    console.log("Search Filter:", {
      title: titleRef.current.value
    });
  }
  const handleUpvote = () => {
    setUpvotes(upvotes + 1);
    setIsUpvoted(true);
  };

  const handleDownvote = () => {
    if (isUpvoted) {
      setUpvotes(Math.max(0, upvotes - 1));
      setIsUpvoted(false);
    }
  };
  const logout = () => {
    // localStorage.removeItem('companyToken');

    // setCompanyData(null);
    // setCompanyToken(null);
    navigate('/');
  };
  const profileUpdate=()=>{
    navigate('/profileUpdate');
  };

  return (
    <div className="fixed top-0 left-0 right-0 bg-slate-800/90 backdrop-blur-md z-50 border-b border-slate-700">
      <div className="max-w-8xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex gap-2 items-center">
            {!isUpvoted ? (
              <button
                onClick={handleUpvote}
                className="bg-pink-700 p-1 text-white font-semibold rounded flex items-center gap-1 cursor-pointer"
              >
                Upvote
                <ThumbsUp className="h-5" />
              </button>
            ) : (
              <div className="flex bg-pink-700 rounded items-center">
                <p className="bg-white p-1 rounded-l">{upvotes} upvotes</p>
                <ThumbsDown
                  onClick={handleDownvote}
                  className="h-5 text-slate-900 cursor-pointer"
                />
              </div>
            )}

          </div>
          <div className="text-2xl font-bold text-cyan-400">
            Inika Agrawal
          </div>
          <div className="hidden md:flex space-x-8">
            {['home', 'about', 'experience', 'projects', 'skills', 'contact'].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className={`capitalize transition-all duration-300 cursor-pointer hover:text-cyan-400 ${activeSection === section ? 'text-cyan-400' : 'text-white/80'
                  }`}
              >
                {section}
              </button>
            ))}
          </div>
          <div className='bg-cyan-400  flex items-center rounded'>

            <input type="text" placeholder='Search for users' className='bg-white max-sm:text-xs p-1 rounded-l outline-none w-full' ref={titleRef} />
            <FaSearch onClick={onSearch} className='text-slate-800 text-lg mx-1 cursor-pointer' />
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="relative">
              <Bell className="text-cyan-400 h-8 w-8 cursor-pointer hover:bg-slate-600 rounded-full p-1" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">3</span>
            </div>

            <div className='flex items-center gap-3'>
              {/* <p className='max-sm:hidden'>Welcome, {"Inika"}</p> */}
              <div className='relative group'>
                <img
                  className='h-8 w-8 border rounded-full cursor-pointer hover:ring-2 hover:ring-blue-300 transition-all duration-200'
                  src=""
                  alt="profile"
                />

                {/* Dropdown Menu */}
                <div className='absolute invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 ease-in-out right-0 top-full mt-2 z-50 min-w-max'>
                  {/* Arrow pointer */}
                  <div className='absolute -top-1 right-3 w-2 h-2 bg-white border-l border-t border-gray-200 transform rotate-45'></div>

                  <ul className='bg-white rounded-lg shadow-lg border border-gray-200 py-1 m-0 text-sm overflow-hidden'>
                    <li
                      onClick={logout}
                      className='px-4 py-2 hover:bg-gray-50 cursor-pointer transition-colors duration-150 flex items-center gap-2 text-gray-700 hover:text-gray-900 whitespace-nowrap'
                    >
                      <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1' />
                      </svg>
                      Logout
                    </li>


                    <li onClick={profileUpdate} className='px-4 py-2 hover:bg-gray-50 cursor-pointer transition-colors duration-150 flex items-center gap-2 text-gray-700 hover:text-gray-900'>
                      
                      <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                      </svg>
                      Profile
                    </li>
                    {/* <li className='px-4 py-2 hover:bg-gray-50 cursor-pointer transition-colors duration-150 flex items-center gap-2 text-gray-700 hover:text-gray-900'>
                    <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' />
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 12a3 3 0 11-6 0 3 3 0 016 0z' />
                    </svg>
                    Settings
                </li> */}

                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Navbar