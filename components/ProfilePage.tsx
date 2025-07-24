
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import EyeIcon from './icons/EyeIcon';
import EyeOffIcon from './icons/EyeOffIcon';
import XIcon from './icons/XIcon';
import CheckIcon from './icons/CheckIcon';
import SaveIcon from './icons/SaveIcon';
import TrashIcon from './icons/TrashIcon';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('Alex');
  const [email, setEmail] = useState('alex@example.com');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Saving profile...');
    setSaveMessage('Your changes have been saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };
  
  const handleDeleteAccount = () => {
      console.log("Deleting account...");
      setIsDeleteModalOpen(false);
      onNavigate('landing');
  }

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-zinc-950 p-6 sm:p-10 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-400/10 dark:bg-purple-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-400/10 dark:bg-pink-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10">
        <AnimatePresence>
          {isDeleteModalOpen && (
            <div key="delete-profile-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  className="bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl w-full max-w-md p-8 text-center border border-stone-200 dark:border-zinc-800"
              >
                  <div className="bg-red-100 dark:bg-red-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <TrashIcon className="h-8 w-8 text-red-600 dark:text-red-400" />
                  </div>
                  <h2 className="text-2xl font-black text-stone-800 dark:text-zinc-50 tracking-tight">Are you absolutely sure?</h2>
                  <p className="mt-4 text-stone-500 dark:text-zinc-400 leading-relaxed">
                      This action is permanent. All of your analysis history, saved reports, and account data will be wiped forever.
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                      <button
                          onClick={() => setIsDeleteModalOpen(false)}
                          className="flex-1 py-4 rounded-2xl font-bold bg-stone-100 dark:bg-zinc-800 hover:bg-stone-200 dark:hover:bg-zinc-700 text-stone-800 dark:text-zinc-100 transition-colors"
                      >
                          Keep My Account
                      </button>
                      <button
                          onClick={handleDeleteAccount}
                          className="flex-1 py-4 rounded-2xl font-bold bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20 transition-all"
                      >
                          Delete Forever
                      </button>
                  </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto space-y-10 pb-12"
        >
        <header className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-black text-stone-800 dark:text-zinc-50 tracking-tight">Profile <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400">Settings</span></h1>
          <p className="text-lg text-stone-500 dark:text-zinc-400">Manage your identity and security preferences.</p>
        </header>

        <form onSubmit={handleSaveChanges} className="space-y-8">
          {/* Personal Information Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-zinc-900 p-8 sm:p-10 rounded-3xl shadow-xl border border-stone-200 dark:border-zinc-800"
          >
            <div className="flex items-center gap-3 mb-8">
                <div className="bg-rose-100 dark:bg-purple-900/30 p-2 rounded-xl">
                    <CheckIcon className="h-5 w-5 text-rose-500 dark:text-purple-400" />
                </div>
                <h2 className="text-xl font-black text-stone-800 dark:text-zinc-50 tracking-tight">Personal Information</h2>
            </div>
            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-bold text-stone-400 dark:text-zinc-400 uppercase tracking-widest">Full Name</label>
                <input 
                    type="text" 
                    id="name" 
                    value={name} 
                    onChange={e => setName(e.target.value)} 
                    className="w-full p-4 bg-stone-50 dark:bg-zinc-800/50 border border-stone-200 dark:border-zinc-800 rounded-2xl dark:text-zinc-100 focus:ring-4 focus:ring-rose-400/10 focus:border-rose-400 transition-all" 
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-bold text-stone-400 dark:text-zinc-400 uppercase tracking-widest">Email Address</label>
                <input 
                    type="email" 
                    id="email" 
                    value={email} 
                    disabled 
                    className="w-full p-4 bg-stone-100 dark:bg-zinc-800/30 border border-stone-200 dark:border-zinc-800 rounded-2xl text-stone-400 dark:text-zinc-500 cursor-not-allowed opacity-60" 
                />
              </div>
            </div>
          </motion.div>
          
          {/* Change Password Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-zinc-900 p-8 sm:p-10 rounded-3xl shadow-xl border border-stone-200 dark:border-zinc-800"
          >
            <div className="flex items-center gap-3 mb-8">
                <div className="bg-pink-100 dark:bg-pink-900/30 p-2 rounded-xl">
                    <SaveIcon className="h-5 w-5 text-orange-500 dark:text-pink-400" />
                </div>
                <h2 className="text-xl font-black text-stone-800 dark:text-zinc-50 tracking-tight">Security & Password</h2>
            </div>
            <div className="space-y-8">
               {['current', 'new', 'confirm'].map((type, idx) => {
                  const value = type === 'current' ? currentPassword : type === 'new' ? newPassword : confirmPassword;
                  const setValue = type === 'current' ? setCurrentPassword : type === 'new' ? setNewPassword : setConfirmPassword;
                  const showValue = type === 'current' ? showCurrentPassword : type === 'new' ? showNewPassword : showConfirmPassword;
                  const setShowValue = type === 'current' ? setShowCurrentPassword : type === 'new' ? setShowNewPassword : setShowConfirmPassword;
                  const label = type === 'confirm' ? 'Confirm New Password' : type.charAt(0).toUpperCase() + type.slice(1) + ' Password';
                  
                  return (
                      <div key={type} className="space-y-2">
                          <label htmlFor={`${type}-password`} className="text-sm font-bold text-stone-400 dark:text-zinc-400 uppercase tracking-widest">{label}</label>
                          <div className="relative">
                              <input 
                                type={showValue ? 'text' : 'password'} 
                                id={`${type}-password`} 
                                value={value} 
                                onChange={e => setValue(e.target.value)} 
                                className="w-full p-4 pr-12 bg-stone-50 dark:bg-zinc-800/50 border border-stone-200 dark:border-zinc-800 rounded-2xl dark:text-zinc-100 focus:ring-4 focus:ring-rose-400/10 focus:border-rose-400 transition-all" 
                              />
                              <button 
                                type="button" 
                                onClick={() => setShowValue(!showValue)} 
                                className="absolute inset-y-0 right-0 flex items-center pr-4 text-zinc-400 hover:text-stone-500 dark:hover:text-zinc-200 transition-colors"
                              >
                                  {showValue ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                              </button>
                          </div>
                      </div>
                  );
               })}
            </div>
          </motion.div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
              <AnimatePresence>
                {saveMessage && (
                  <motion.div 
                    key="save-profile-message"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex items-center gap-2 text-green-600 dark:text-green-400 font-bold"
                  >
                      <CheckIcon className="h-5 w-5" />
                      {saveMessage}
                  </motion.div>
                )}
              </AnimatePresence>
              <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full sm:w-auto bg-gradient-to-r from-rose-400 to-orange-300 dark:from-purple-400 dark:to-pink-400 text-white font-black py-4 px-10 rounded-2xl shadow-2xl hover:opacity-95 transition-all"
              >
                  Save All Changes
              </motion.button>
          </div>
        </form>

        {/* Danger Zone */}
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 bg-red-50 dark:bg-red-950/20 p-8 sm:p-10 rounded-3xl border border-red-100 dark:border-red-900/50 space-y-6"
        >
          <div className="flex items-center gap-3">
              <div className="bg-red-100 dark:bg-red-900/30 p-2 rounded-xl">
                  <TrashIcon className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
              <h2 className="text-xl font-black text-red-800 dark:text-red-200 tracking-tight">Danger Zone</h2>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div className="space-y-1">
                  <h3 className="font-bold text-stone-800 dark:text-zinc-100">Delete Your Account</h3>
                  <p className="text-stone-500 dark:text-zinc-400 max-w-lg">This will permanently remove all your data. This action cannot be undone.</p>
              </div>
              <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="w-full sm:w-auto bg-red-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-red-700 transition-colors shadow-lg shadow-red-600/20"
              >
                  Delete Account
              </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </div>
  );
};

export default ProfilePage;
