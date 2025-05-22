
import React, { useState } from 'react';
import { motion } from 'motion/react';
import GoogleIcon from './icons/GoogleIcon';

interface AuthPageProps {
  onLoginSuccess: (isMock?: boolean) => Promise<void> | void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [isMockLoading, setIsMockLoading] = useState(false);
    const [authError, setAuthError] = useState<string | null>(null);

    const handleGoogleSignIn = async () => {
        setIsGoogleLoading(true);
        setAuthError(null);
        try {
            await onLoginSuccess(false);
        } catch (err: any) {
            setAuthError(err?.message || "Google sign in failed.");
        } finally {
            setIsGoogleLoading(false);
        }
    };

    const handleMockSignIn = async () => {
        setIsMockLoading(true);
        setAuthError(null);
        try {
            await onLoginSuccess(true);
        } catch (err: any) {
            setAuthError(err?.message || "Mock login failed.");
        } finally {
            setIsMockLoading(false);
        }
    };

    const isLocal = true;

    return (
        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden min-h-screen bg-stone-50 dark:bg-zinc-950">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-400/10 dark:bg-purple-500/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-400/10 dark:bg-pink-500/5 rounded-full blur-[120px]" />
            </div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md space-y-8 relative z-10"
            >
                <div>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-stone-800 dark:text-zinc-50">
                        Welcome to ResumeFlow
                    </h2>
                    <p className="mt-2 text-center text-sm text-stone-500 dark:text-zinc-400">
                        Sign in to save your reports and track your progress.
                    </p>
                </div>

                <div className="bg-white dark:bg-zinc-800 p-8 rounded-[2rem] shadow-2xl border border-stone-100 dark:border-zinc-700">
                    {authError && (
                        <div className="mb-6 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-sm">
                            <p className="font-semibold mb-1">Login Notice</p>
                            <p>{authError}</p>
                        </div>
                    )}

                    <div className="space-y-6">
                        <button
                            type="button"
                            onClick={handleGoogleSignIn}
                            disabled={isGoogleLoading || isMockLoading}
                            className="w-full flex items-center justify-center gap-3 py-4 px-4 text-lg font-bold rounded-xl border border-stone-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-stone-600 dark:text-zinc-200 hover:bg-stone-50 dark:hover:bg-zinc-600 transition-all shadow-sm disabled:opacity-75 disabled:cursor-wait"
                        >
                            <GoogleIcon className="h-6 w-6" />
                            {isGoogleLoading ? 'Signing in...' : 'Sign in with Google'}
                        </button>

                        {isLocal && (
                            <div className="pt-4 border-t border-stone-100 dark:border-zinc-700 mt-4 text-center">
                                <p className="text-xs text-stone-500 dark:text-zinc-400 mb-3">
                                    Running locally? Bypass Firebase configuration and sign in immediately with a local account:
                                </p>
                                <button
                                    type="button"
                                    onClick={handleMockSignIn}
                                    disabled={isGoogleLoading || isMockLoading}
                                    className="w-full flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold rounded-xl border border-stone-200 dark:border-zinc-700 bg-stone-900 text-white hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white transition-all shadow-sm disabled:opacity-75"
                                >
                                    {isMockLoading ? 'Signing in...' : 'Bypass with Mock Login'}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AuthPage;