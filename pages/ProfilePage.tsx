
import React, { useState } from 'react';
import EyeIcon from '../components/icons/EyeIcon';
import EyeOffIcon from '../components/icons/EyeOffIcon';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('Alex');
  const [email, setEmail] = useState('alex@example.com'); // This would typically come from user context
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
    // In a real app, you'd perform validation and an API call here.
    console.log('Saving profile...');
    setSaveMessage('Your changes have been saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000); // Clear message after 3 seconds
  };
  
  const handleDeleteAccount = () => {
      // In a real app, this would trigger an API call and then log the user out.
      console.log("Deleting account...");
      setIsDeleteModalOpen(false);
      onNavigate('/'); // Redirect to landing after deletion
  }

  const renderDeleteModal = () => (
    <div 
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
        onClick={() => setIsDeleteModalOpen(false)}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-account-title"
    >
        <div 
            className="bg-white dark:bg-zinc-800 rounded-2xl shadow-xl w-full max-w-md p-6 text-center"
            onClick={e => e.stopPropagation()}
        >
            <h2 id="delete-account-title" className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">Are you sure?</h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                This action cannot be undone. All of your analysis history and data will be permanently deleted.
            </p>
            <div className="mt-6 flex justify-center gap-4">
                <button
                    onClick={() => setIsDeleteModalOpen(false)}
                    className="py-2 px-6 rounded-lg font-semibold bg-zinc-100 dark:bg-zinc-700 hover:bg-zinc-200 dark:hover:bg-zinc-600 text-zinc-800 dark:text-zinc-200 transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={handleDeleteAccount}
                    className="py-2 px-6 rounded-lg font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors"
                >
                    Delete Account
                </button>
            </div>
        </div>
    </div>
  );

  return (
    <>
      {isDeleteModalOpen && renderDeleteModal()}
      <div className="max-w-3xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-zinc-50">Profile Settings</h1>
          <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">Manage your account details and security settings.</p>
        </header>

        <form onSubmit={handleSaveChanges}>
          {/* Personal Information Card */}
          <div className="bg-white dark:bg-zinc-800 p-6 sm:p-8 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-700">
            <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100 mb-6">Personal Information</h2>
            <div className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Full Name</label>
                <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-transparent dark:text-zinc-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">Email Address</label>
                <input type="email" id="email" value={email} disabled className="w-full p-3 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-zinc-100 dark:bg-zinc-700/50 text-zinc-500 dark:text-zinc-400 cursor-not-allowed" />
              </div>
            </div>
          </div>
          
          {/* Change Password Card */}
          <div className="mt-8 bg-white dark:bg-zinc-800 p-6 sm:p-8 rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-700">
            <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100 mb-6">Change Password</h2>
            <div className="space-y-6">
               {['current', 'new', 'confirm'].map(type => {
                  const value = type === 'current' ? currentPassword : type === 'new' ? newPassword : confirmPassword;
                  const setValue = type === 'current' ? setCurrentPassword : type === 'new' ? setNewPassword : setConfirmPassword;
                  const showValue = type === 'current' ? showCurrentPassword : type === 'new' ? showNewPassword : showConfirmPassword;
                  const setShowValue = type === 'current' ? setShowCurrentPassword : type === 'new' ? setShowNewPassword : setShowConfirmPassword;
                  const label = type.charAt(0).toUpperCase() + type.slice(1) + ' Password';
                  return (
                      <div key={type}>
                          <label htmlFor={`${type}-password`} className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">{label}</label>
                          <div className="relative">
                              <input type={showValue ? 'text' : 'password'} id={`${type}-password`} value={value} onChange={e => setValue(e.target.value)} className="w-full p-3 pr-10 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-transparent dark:text-zinc-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition" />
                              <button type="button" onClick={() => setShowValue(!showValue)} className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200">
                                  {showValue ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                              </button>
                          </div>
                      </div>
                  );
               })}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-green-600 dark:text-green-400 font-semibold transition-opacity duration-300 order-2 sm:order-1" style={{ opacity: saveMessage ? 1 : 0 }}>
                  {saveMessage || <span>&nbsp;</span>}
              </div>
              <button
                  type="submit"
                  className="w-full sm:w-auto order-1 sm:order-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold py-3 px-8 rounded-full hover:opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md"
              >
                  Save Changes
              </button>
          </div>
        </form>

        {/* Danger Zone */}
        <div className="mt-12 bg-red-50 dark:bg-red-900/30 p-6 rounded-2xl border border-red-200 dark:border-red-800">
          <h2 className="text-xl font-bold text-red-800 dark:text-red-200">Danger Zone</h2>
          <div className="mt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                  <h3 className="font-semibold text-zinc-800 dark:text-zinc-200">Delete Your Account</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-lg">Once you delete your account, there is no going back. Please be certain.</p>
              </div>
              <button
                  onClick={() => setIsDeleteModalOpen(true)}
                  className="bg-red-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-red-700 transition-colors whitespace-nowrap"
              >
                  Delete Account
              </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfilePage;
