'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <header className="fixed inset-x-0 top-0 w-full z-50 transition-all duration-300" style={{
      backgroundColor: isScrolled ? 'rgba(0, 0, 0, 0.95)' : 'rgba(0, 0, 0, 0.8)',
      backdropFilter: isScrolled ? 'blur(16px)' : 'blur(8px)',
      borderBottom: isScrolled ? '1px solid rgba(255, 255, 255, 0.05)' : 'none'
    }}>
      <div className="w-full px-6">
        <div className="flex items-center h-16 lg:h-20 w-full">
          {/* Left Section - Logo and Dark Mode */}
          <div className="flex items-center">
            {/* Logo */}
            <div className="flex items-center mr-6">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-black font-black text-lg">D</span>
              </div>
            </div>

            {/* Dark Mode Toggle */}
            <div className="hidden lg:flex items-center">
              <button
                onClick={toggleDarkMode}
                className="relative inline-flex items-center h-6 rounded-full w-11 bg-gray-700 transition-colors focus:outline-none"
              >
                <span
                  className={`${
                    isDarkMode ? 'translate-x-6' : 'translate-x-1'
                  } inline-block w-4 h-4 transform bg-white rounded-full transition-transform`}
                />
              </button>
            </div>
          </div>

          {/* Navigation - Desktop - Centered */}
          <nav className="hidden lg:flex items-center justify-center flex-1">
            <div className="flex items-center gap-8">
              <div className="relative group">
                <button className="flex items-center gap-1 text-white hover:text-primary transition-colors text-xs font-medium tracking-wide">
                  WHAT WE DO
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 text-white hover:text-primary transition-colors text-xs font-medium tracking-wide">
                  WHO WE HELP
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 text-white hover:text-primary transition-colors text-xs font-medium tracking-wide">
                  WHO WE ARE
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 text-white hover:text-primary transition-colors text-xs font-medium tracking-wide">
                  HOW WE DELIVER
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <div className="relative group">
                <button className="flex items-center gap-1 text-white hover:text-primary transition-colors text-xs font-medium tracking-wide">
                  JOIN DEVSINC
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>
          </nav>

          {/* Right Section - CTA Buttons and Global */}
          <div className="flex items-center gap-4">
            {/* Explore Careers Button */}
            <a 
              href="#careers" 
              className="hidden lg:flex px-6 py-2.5 text-black text-sm font-medium rounded-full hover:opacity-90 transition-all duration-200"
              style={{ backgroundColor: '#57BBB1' }}
            >
              Explore Careers
            </a>
            
            {/* Let's Talk Business Button */}
            <a 
              href="#contact" 
              className="hidden lg:flex px-6 py-2.5 bg-transparent border border-primary text-primary text-sm font-medium rounded-full hover:bg-primary hover:text-black transition-all duration-200"
            >
              Let's Talk Business
            </a>

            {/* Global Dropdown */}
            <button className="hidden lg:flex items-center gap-1 text-white hover:text-primary transition-colors text-sm font-medium ml-4">
              Global
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
