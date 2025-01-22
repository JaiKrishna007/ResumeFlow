
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import UserIcon from './icons/UserIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import ThemeToggle from './ThemeToggle';
import LogoutIcon from './icons/LogoutIcon';
import SettingsIcon from './icons/SettingsIcon';
import SupportIcon from './icons/SupportIcon';
import MenuIcon from './icons/MenuIcon';
import XCloseIcon from './icons/XCloseIcon';

interface NavbarProps {
  isLoggedIn: boolean;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  currentPage: string;
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  userName?: string;
}

const Navbar: React.FC<NavbarProps> = ({ 
  isLoggedIn, 
  onNavigate, 
  onLogout, 
  currentPage, 
  theme, 
  setTheme,
  userName = 'Alex'
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobileDropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  
  const handleDashboardClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('dashboard');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const clickedOutsideDesktop = !desktopDropdownRef.current || !desktopDropdownRef.current.contains(target);
      const clickedOutsideMobile = !mobileDropdownRef.current || !mobileDropdownRef.current.contains(target);
      
      if (clickedOutsideDesktop && clickedOutsideMobile) {
        setIsDropdownOpen(false);
      }
       if (mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        // A bit of a hack to prevent closing when the menu button is clicked
        const menuButton = document.getElementById('mobile-menu-button');
        if (menuButton && menuButton.contains(target)) {
          return;
        }
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogoutClick = () => {
    setIsDropdownOpen(false);
    setShowLogoutConfirm(true);
  }

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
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
      {currentPage !== 'dashboard' && (
        <a href="#" onClick={(e) => { e.preventDefault(); handleMobileNavigate('dashboard'); }} className="block py-2 px-3 text-stone-600 dark:text-zinc-200 rounded-md text-base font-medium hover:bg-stone-100 dark:hover:bg-zinc-700">Dashboard</a>
      )}
      <a href="#" onClick={(e) => { e.preventDefault(); handleMobileNavigate('how-it-works'); }} className={`block py-2 px-3 rounded-md text-base font-medium ${currentPage === 'how-it-works' ? 'bg-rose-50 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300' : 'text-stone-600 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-700'}`}>How It Works</a>
      <a href="#" onClick={(e) => { e.preventDefault(); handleMobileNavigate('about-us'); }} className={`block py-2 px-3 rounded-md text-base font-medium ${currentPage === 'about-us' ? 'bg-rose-50 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300' : 'text-stone-600 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-700'}`}>About Us</a>
    </>
  )

  return (
    <header className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-stone-200 dark:border-zinc-800">
      <nav className="container mx-auto px-4 sm:px-6 flex justify-between items-center h-20">
        {/* Logo on the left */}
        <div className="flex items-center">
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('landing'); }} className="text-2xl font-bold text-stone-800 dark:text-zinc-50">
            Resume<span className="bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 bg-clip-text text-transparent">Flow</span>
          </a>
        </div>
        
        {/* Right side container for links and controls */}
        <div className="flex items-center">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
                {currentPage !== 'dashboard' && (
                    <button onClick={handleDashboardClick} className="text-stone-500 dark:text-zinc-300 font-medium hover:text-stone-800 dark:hover:text-white transition-colors duration-300">Dashboard</button>
                )}
                
                <button 
                    onClick={() => onNavigate('how-it-works')} 
                    className={`font-medium transition-colors duration-300 ${currentPage === 'how-it-works' ? 'text-rose-500 dark:text-purple-400' : 'text-stone-500 dark:text-zinc-300 hover:text-stone-800 dark:hover:text-white'}`}>How It Works</button>
                
                <button 
                    onClick={() => onNavigate('about-us')} 
                    className={`font-medium transition-colors duration-300 ${currentPage === 'about-us' ? 'text-rose-500 dark:text-purple-400' : 'text-stone-500 dark:text-zinc-300 hover:text-stone-800 dark:hover:text-white'}`}>About Us</button>
                
                <ThemeToggle theme={theme} setTheme={setTheme} />

                {!isLoggedIn ? (
                  <>
                    <button onClick={() => onNavigate('auth')} className="text-stone-500 dark:text-zinc-300 font-medium hover:text-stone-800 dark:hover:text-white transition-colors duration-300">
                      Log In / Sign Up
                    </button>
                    <button onClick={() => onNavigate('upload')} className="bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 text-white font-semibold py-2 px-5 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                      Analyze Resume
                    </button>
                  </>
                ) : (
                  <div className="relative" ref={desktopDropdownRef}>
                    <button 
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                      className="flex items-center space-x-2 cursor-pointer group" 
                      aria-label="User menu"
                      aria-haspopup="true"
                      aria-expanded={isDropdownOpen}
                    >
                        <div className="p-2 rounded-full bg-stone-100 dark:bg-zinc-700 group-hover:bg-stone-200 dark:group-hover:bg-zinc-600 transition-colors duration-300">
                          <UserIcon className="h-5 w-5 text-stone-600 dark:text-zinc-200" />
                        </div>
                        <ChevronDownIcon className={`h-4 w-4 text-stone-500 dark:text-zinc-300 group-hover:text-stone-800 dark:group-hover:text-white transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div 
                          key="desktop-dropdown-menu"
                          initial={{ opacity: 0, y: -10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ duration: 0.15, ease: 'easeOut' }}
                          className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl bg-white dark:bg-zinc-800 shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none z-50 border border-stone-100 dark:border-zinc-700 overflow-hidden"
                          role="menu"
                          aria-orientation="vertical"
                          aria-labelledby="menu-button"
                        >
                          <div className="py-1" role="none">
                            <div className="px-4 py-3 border-b border-stone-100 dark:border-zinc-700 bg-stone-50/50 dark:bg-zinc-900/50">
                              <p className="text-xs text-stone-400 dark:text-zinc-400" role="none">Signed in as</p>
                              <p className="text-sm font-semibold text-stone-800 dark:text-zinc-100 truncate" role="none">{userName}</p>
                            </div>
                            <button onClick={() => handleDropdownNavigate('dashboard')} className={`w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${currentPage === 'dashboard' ? 'bg-rose-50 dark:bg-purple-900/20 text-rose-500 dark:text-purple-400' : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-700/50'}`} role="menuitem">
                              <UserIcon className="h-4 w-4" />
                              Dashboard
                            </button>
                            <button onClick={() => handleDropdownNavigate('profile')} className={`w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${currentPage === 'profile' ? 'bg-rose-50 dark:bg-purple-900/20 text-rose-500 dark:text-purple-400' : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-700/50'}`} role="menuitem">
                              <SettingsIcon className="h-4 w-4" />
                              Settings
                            </button>
                            <button onClick={() => handleDropdownNavigate('help-center')} className={`w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${currentPage === 'help-center' ? 'bg-rose-50 dark:bg-purple-900/20 text-rose-500 dark:text-purple-400' : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-700/50'}`} role="menuitem">
                              <SupportIcon className="h-4 w-4" />
                              Support
                            </button>
                            
                            <div className="border-t border-stone-100 dark:border-zinc-700 my-1"></div>

                            <button
                              onClick={handleLogoutClick}
                              className="w-full text-left flex items-center gap-3 text-red-600 dark:text-red-400 px-4 py-2.5 text-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                              role="menuitem"
                            >
                              <LogoutIcon className="h-4 w-4" />
                              Log Out
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
            </div>

            {/* Mobile controls */}
            <div className="flex items-center md:hidden space-x-2">
                <ThemeToggle theme={theme} setTheme={setTheme} />
                {!isLoggedIn && 
                    <button onClick={() => onNavigate('upload')} className="bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 text-white font-semibold py-2 px-4 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md text-sm">
                      Analyze
                    </button>
                }
                {isLoggedIn && (
                    <div className="relative" ref={mobileDropdownRef}>
                        <button 
                          onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                          className="flex items-center space-x-2 cursor-pointer group"
                        >
                            <div className="p-2 rounded-full bg-stone-100 dark:bg-zinc-700 group-hover:bg-stone-200 dark:group-hover:bg-zinc-600 transition-colors duration-300">
                              <UserIcon className="h-5 w-5 text-stone-600 dark:text-zinc-200" />
                            </div>
                        </button>
                        <AnimatePresence>
                          {isDropdownOpen && (
                            <motion.div 
                              key="mobile-dropdown-menu"
                              initial={{ opacity: 0, y: -10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10, scale: 0.95 }}
                              transition={{ duration: 0.15, ease: 'easeOut' }}
                              className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl bg-white dark:bg-zinc-800 shadow-xl ring-1 ring-black ring-opacity-5 focus:outline-none z-50 border border-stone-100 dark:border-zinc-700 overflow-hidden"
                            >
                                <div className="py-1" role="none">
                                  <div className="px-4 py-3 border-b border-stone-100 dark:border-zinc-700 bg-stone-50/50 dark:bg-zinc-900/50">
                                    <p className="text-xs text-stone-400 dark:text-zinc-400" role="none">Signed in as</p>
                                    <p className="text-sm font-semibold text-stone-800 dark:text-zinc-100 truncate" role="none">{userName}</p>
                                  </div>
                                  <button onClick={() => handleDropdownNavigate('dashboard')} className={`w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${currentPage === 'dashboard' ? 'bg-rose-50 dark:bg-purple-900/20 text-rose-500 dark:text-purple-400' : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-700/50'}`} role="menuitem">
                                    <UserIcon className="h-4 w-4" />
                                    Dashboard
                                  </button>
                                  <button onClick={() => handleDropdownNavigate('profile')} className={`w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${currentPage === 'profile' ? 'bg-rose-50 dark:bg-purple-900/20 text-rose-500 dark:text-purple-400' : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-700/50'}`} role="menuitem">
                                    <SettingsIcon className="h-4 w-4" />
                                    Settings
                                  </button>
                                  <button onClick={() => handleDropdownNavigate('help-center')} className={`w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${currentPage === 'help-center' ? 'bg-rose-50 dark:bg-purple-900/20 text-rose-500 dark:text-purple-400' : 'text-stone-600 dark:text-zinc-300 hover:bg-stone-50 dark:hover:bg-zinc-700/50'}`} role="menuitem">
                                    <SupportIcon className="h-4 w-4" />
                                    Support
                                  </button>
                                  
                                  <div className="border-t border-stone-100 dark:border-zinc-700 my-1"></div>

                                  <button
                                    onClick={handleLogoutClick}
                                    className="w-full text-left flex items-center gap-3 text-red-600 dark:text-red-400 px-4 py-2.5 text-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                                    role="menuitem"
                                  >
                                    <LogoutIcon className="h-4 w-4" />
                                    Log Out
                                  </button>
                                </div>
                              </motion.div>
                          )}
                        </AnimatePresence>
                    </div>
                )}
                <button 
                    id="mobile-menu-button"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 rounded-md text-stone-500 dark:text-zinc-400 hover:bg-stone-100 dark:hover:bg-zinc-700"
                    aria-label="Open main menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    {isMobileMenuOpen ? <XCloseIcon className="h-6 w-6"/> : <MenuIcon className="h-6 w-6"/>}
                </button>
            </div>
        </div>
        {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutConfirm && (
          <div key="logout-confirm-overlay" className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutConfirm(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl p-6 border border-stone-100 dark:border-zinc-700"
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 mb-4 mx-auto">
                <LogoutIcon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-center text-stone-800 dark:text-zinc-50 mb-2">Confirm Logout</h3>
              <p className="text-center text-stone-500 dark:text-zinc-400 mb-6">
                Are you sure you want to log out? You'll need to sign in again to access your dashboard.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-stone-200 dark:border-zinc-700 text-stone-600 dark:text-zinc-300 font-semibold hover:bg-stone-50 dark:hover:bg-zinc-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmLogout}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg shadow-red-500/20 transition-all"
                >
                  Log Out
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>

        {/* Mobile Menu Panel */}
        <AnimatePresence>
            {isMobileMenuOpen && (
                 <motion.div 
                    key="mobile-menu-panel"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    ref={mobileMenuRef}
                    className="md:hidden fixed inset-0 top-20 z-40 overflow-hidden"
                 >
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
                    <motion.div 
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ delay: 0.1, duration: 0.2 }}
                        className="relative bg-white dark:bg-zinc-800 h-full p-6 border-t border-stone-200 dark:border-zinc-700 shadow-2xl"
                    >
                        <div className="space-y-3">
                          {navLinks}
                        </div>
                        {!isLoggedIn && (
                          <div className="mt-6 pt-6 border-t border-stone-200 dark:border-zinc-700">
                            <a href="#" onClick={(e) => { e.preventDefault(); handleMobileNavigate('auth'); }} className="block w-full text-center py-3 px-4 rounded-lg font-semibold bg-stone-100 dark:bg-zinc-700 text-stone-700 dark:text-zinc-100">
                                Log In / Sign Up
                            </a>
                          </div>
                        )}
                    </motion.div>
                 </motion.div>
            )}
        </AnimatePresence>
    </header>
  );
};

export default Navbar;
