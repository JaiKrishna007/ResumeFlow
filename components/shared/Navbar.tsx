
import React, { useState, useEffect, useRef } from 'react';
import UserIcon from '../icons/UserIcon';
import ChevronDownIcon from '../icons/ChevronDownIcon';
import ThemeToggle from './ThemeToggle';
import LogoutIcon from '../icons/LogoutIcon';
import SettingsIcon from '../icons/SettingsIcon';
import SupportIcon from '../icons/SupportIcon';
import MenuIcon from '../icons/MenuIcon';
import XCloseIcon from '../icons/XCloseIcon';

interface NavbarProps {
  isLoggedIn: boolean;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  currentPage: string;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
}

const Navbar: React.FC<NavbarProps> = ({ isLoggedIn, onNavigate, onLogout, currentPage, theme, setTheme }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  
  const handleDashboardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('/dashboard');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
       if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        // A bit of a hack to prevent closing when the menu button is clicked
        const menuButton = document.getElementById('mobile-menu-button');
        if (menuButton && menuButton.contains(event.target as Node)) {
          return;
        }
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  const handleLogoutClick = () => {
    setIsDropdownOpen(false);
    onLogout();
  }
  
  const handleDropdownNavigate = (page: string) => {
    setIsDropdownOpen(false);
    onNavigate(page);
  }

  const handleMobileNavigate = (page: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(page);
  }

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : 'auto';
  }, [isMobileMenuOpen]);

  const navLinks = (
    <>
      {currentPage !== '/dashboard' && (
        <a href="#" onClick={(e) => { e.preventDefault(); handleMobileNavigate('/dashboard'); }} className="block py-2 px-3 text-zinc-700 dark:text-zinc-200 rounded-md text-base font-medium hover:bg-zinc-100 dark:hover:bg-zinc-700">Dashboard</a>
      )}
      <a href="#" onClick={(e) => { e.preventDefault(); handleMobileNavigate('/how-it-works'); }} className={`block py-2 px-3 rounded-md text-base font-medium ${currentPage === '/how-it-works' ? 'bg-purple-50 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300' : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700'}`}>How It Works</a>
      <a href="#" onClick={(e) => { e.preventDefault(); handleMobileNavigate('/about-us'); }} className={`block py-2 px-3 rounded-md text-base font-medium ${currentPage === '/about-us' ? 'bg-purple-50 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300' : 'text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700'}`}>About Us</a>
    </>
  )

  return (
    <header className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-zinc-200 dark:border-zinc-800">
      <nav className="container mx-auto px-4 sm:px-6 flex justify-between items-center h-20">
        {/* Logo on the left */}
        <div className="flex items-center">
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Resume<span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Flow</span>
          </a>
        </div>
        
        {/* Right side container for links and controls */}
        <div className="flex items-center">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
                {currentPage !== '/dashboard' && (
                    <button onClick={handleDashboardClick} className="text-zinc-600 dark:text-zinc-300 font-medium hover:text-zinc-900 dark:hover:text-white transition-colors duration-300">Dashboard</button>
                )}
                
                <button 
                    onClick={() => onNavigate('/how-it-works')} 
                    className={`font-medium transition-colors duration-300 ${currentPage === '/how-it-works' ? 'text-purple-600 dark:text-purple-400' : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'}`}>How It Works</button>
                
                <button 
                    onClick={() => onNavigate('/about-us')} 
                    className={`font-medium transition-colors duration-300 ${currentPage === '/about-us' ? 'text-purple-600 dark:text-purple-400' : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'}`}>About Us</button>
                
                <ThemeToggle theme={theme} setTheme={setTheme} />

                {!isLoggedIn ? (
                  <>
                    <button onClick={() => onNavigate('/auth')} className="text-zinc-600 dark:text-zinc-300 font-medium hover:text-zinc-900 dark:hover:text-white transition-colors duration-300">
                      Log In / Sign Up
                    </button>
                    <button onClick={() => onNavigate('/ResumeAnalyze')} className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-2 px-5 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                      Analyze Resume
                    </button>
                  </>
                ) : (
                  <div className="relative" ref={dropdownRef}>
                    <button 
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                      className="flex items-center space-x-2 cursor-pointer group" 
                      aria-label="User menu"
                      aria-haspopup="true"
                      aria-expanded={isDropdownOpen}
                    >
                        <div className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-700 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-600 transition-colors duration-300">
                          <UserIcon className="h-5 w-5 text-zinc-700 dark:text-zinc-200" />
                        </div>
                        <ChevronDownIcon className={`h-4 w-4 text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isDropdownOpen && (
                      <div 
                        className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white dark:bg-zinc-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
                        role="menu"
                        aria-orientation="vertical"
                        aria-labelledby="menu-button"
                      >
                        <div className="py-1" role="none">
                          <div className="px-4 py-2 border-b border-zinc-200 dark:border-zinc-700">
                            <p className="text-sm text-zinc-600 dark:text-zinc-400" role="none">Signed in as</p>
                            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate" role="none">Alex</p>
                          </div>
                          <a href="#" onClick={(e) => { e.preventDefault(); handleDropdownNavigate('/dashboard'); }} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200 block px-4 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700" role="menuitem">
                            <UserIcon className="h-4 w-4" />
                            Dashboard
                          </a>
                          <a href="#" onClick={(e) => { e.preventDefault(); handleDropdownNavigate('/profile'); }} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200 block px-4 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700" role="menuitem">
                            <SettingsIcon className="h-4 w-4" />
                            Settings
                          </a>
                          <a href="#" onClick={(e) => { e.preventDefault(); handleDropdownNavigate('/help-center'); }} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200 block px-4 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700" role="menuitem">
                            <SupportIcon className="h-4 w-4" />
                            Support
                          </a>
                          
                          <div className="border-t border-zinc-200 dark:border-zinc-700 my-1"></div>

                          <button
                            onClick={handleLogoutClick}
                            className="w-full text-left flex items-center gap-3 text-red-600 dark:text-red-400 block px-4 py-2 text-sm hover:bg-red-50 dark:hover:bg-red-900/40"
                            role="menuitem"
                          >
                            <LogoutIcon className="h-4 w-4" />
                            Log Out
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
            </div>

            {/* Mobile controls */}
            <div className="flex items-center md:hidden space-x-2">
                <ThemeToggle theme={theme} setTheme={setTheme} />
                {!isLoggedIn && 
                    <button onClick={() => onNavigate('/ResumeAnalyze')} className="bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-2 px-4 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md text-sm">
                      Analyze
                    </button>
                }
                {isLoggedIn && (
                    <div className="relative" ref={dropdownRef}>
                        <button 
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                          className="flex items-center space-x-2 cursor-pointer group"
                        >
                            <div className="p-2 rounded-full bg-zinc-100 dark:bg-zinc-700 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-600 transition-colors duration-300">
                              <UserIcon className="h-5 w-5 text-zinc-700 dark:text-zinc-200" />
                            </div>
                        </button>
                        {isDropdownOpen && (
                          <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white dark:bg-zinc-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                              <div className="py-1" role="none">
                                <div className="px-4 py-2 border-b border-zinc-200 dark:border-zinc-700">
                                  <p className="text-sm text-zinc-600 dark:text-zinc-400" role="none">Signed in as</p>
                                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate" role="none">Alex</p>
                                </div>
                                <a href="#" onClick={(e) => { e.preventDefault(); handleDropdownNavigate('/dashboard'); }} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200 block px-4 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700" role="menuitem">
                                  <UserIcon className="h-4 w-4" />
                                  Dashboard
                                </a>
                                <a href="#" onClick={(e) => { e.preventDefault(); handleDropdownNavigate('/profile'); }} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200 block px-4 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700" role="menuitem">
                                  <SettingsIcon className="h-4 w-4" />
                                  Settings
                                </a>
                                <a href="#" onClick={(e) => { e.preventDefault(); handleDropdownNavigate('/help-center'); }} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-200 block px-4 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-700" role="menuitem">
                                  <SupportIcon className="h-4 w-4" />
                                  Support
                                </a>
                                
                                <div className="border-t border-zinc-200 dark:border-zinc-700 my-1"></div>

                                <button
                                  onClick={handleLogoutClick}
                                  className="w-full text-left flex items-center gap-3 text-red-600 dark:text-red-400 block px-4 py-2 text-sm hover:bg-red-50 dark:hover:bg-red-900/40"
                                  role="menuitem"
                                >
                                  <LogoutIcon className="h-4 w-4" />
                                  Log Out
                                </button>
                              </div>
                            </div>
                        )}
                    </div>
                )}
                <button 
                    id="mobile-menu-button"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 rounded-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-700"
                    aria-label="Open main menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    {isMobileMenuOpen ? <XCloseIcon className="h-6 w-6"/> : <MenuIcon className="h-6 w-6"/>}
                </button>
            </div>
        </div>
      </nav>

        {/* Mobile Menu Panel */}
        {isMobileMenuOpen && (
             <div 
                ref={mobileMenuRef}
                className="md:hidden fixed inset-0 top-20 z-40"
             >
                <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
                <div className="relative bg-white dark:bg-zinc-800 h-full p-6 border-t border-zinc-200 dark:border-zinc-700">
                    <div className="space-y-3">
                      {navLinks}
                    </div>
                    {!isLoggedIn && (
                      <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-700">
                        <a href="#" onClick={(e) => { e.preventDefault(); handleMobileNavigate('/auth'); }} className="block w-full text-center py-3 px-4 rounded-lg font-semibold bg-zinc-100 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-100">
                            Log In / Sign Up
                        </a>
                      </div>
                    )}
                </div>
             </div>
        )}
    </header>
  );
};

export default Navbar;
