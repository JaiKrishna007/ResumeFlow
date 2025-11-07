
import React, { useState, useEffect } from 'react';
import GoogleIcon from '../components/icons/GoogleIcon';
import EyeIcon from '../components/icons/EyeIcon';
import EyeOffIcon from '../components/icons/EyeOffIcon';
import PasswordStrengthIndicator from '../components/shared/PasswordStrengthIndicator';

interface AuthPageProps {
  onLoginSuccess: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
    const [isLogin, setIsLogin] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [passwordStrength, setPasswordStrength] = useState(0);
    const [isGoogleLoading, setIsGoogleLoading] = useState(false);

    const calculatePasswordStrength = (password: string): number => {
        let score = 0;
        if (!password) return 0;
        
        const hasNumber = /\d/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const hasUppercase = /[A-Z]/.test(password);
        const hasSpecialChar = /[^A-Za-z0-9]/.test(password);

        if (password.length >= 8) {
            score++;
            if (hasNumber) score++;
            if (hasLowercase && hasUppercase) score++;
            if (hasSpecialChar) score++;
        } else if (password.length > 0) {
            return 1; // Weak if less than 8 but not empty
        }
        
        return score > 4 ? 4 : score;
    };

    const validate = (currentFormData: typeof formData) => {
        const newErrors: { [key: string]: string } = {};

        if (!isLogin) {
            if (currentFormData.password && currentFormData.password.length < 8) {
                newErrors.password = 'Password must be at least 8 characters.';
            }

            if (currentFormData.confirmPassword && currentFormData.password !== currentFormData.confirmPassword) {
                newErrors.confirmPassword = 'Passwords do not match.';
            }
        }
        
        if (currentFormData.email && !/\S+@\S+\.\S+/.test(currentFormData.email)) {
            newErrors.email = 'Email address is invalid.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        const newFormData = { ...formData, [name]: value };
        setFormData(newFormData);
        
        // We validate on change to give real-time feedback
        validate(newFormData);

        if (name === 'password') {
            setPasswordStrength(calculatePasswordStrength(value));
        }
    };
    
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Final validation check on submit
        if (validate(formData)) {
            console.log("Form submitted successfully", formData);
            // Simulate successful login/signup for email/password
            onLoginSuccess();
        } else {
            console.log("Form has errors.");
        }
    };
    
    const handleGoogleSignIn = () => {
        setIsGoogleLoading(true);
        // Simulate Google OAuth flow
        setTimeout(() => {
            onLoginSuccess();
        }, 1500);
    };

    useEffect(() => {
        // Reset form state when toggling between Login and Sign Up
        setFormData({ email: '', password: '', confirmPassword: '' });
        setErrors({});
        setShowPassword(false);
        setShowConfirmPassword(false);
        setPasswordStrength(0);
        setIsGoogleLoading(false);
    }, [isLogin]);

    const isFormInvalid = () => {
        if (isLogin) {
            return !formData.email || !formData.password || !!errors.email;
        }
        // For sign up
        return (
            !formData.email ||
            !formData.password ||
            !formData.confirmPassword ||
            Object.keys(errors).length > 0
        );
    };

    return (
        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-md space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                        {isLogin ? 'Welcome Back!' : 'Create your Account'}
                    </h2>
                </div>

                <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-xl border border-zinc-100 dark:border-zinc-700">
                    <div className="space-y-6">
                        <button
                            type="button"
                            onClick={handleGoogleSignIn}
                            disabled={isGoogleLoading}
                            className="w-full flex items-center justify-center gap-3 py-3 px-4 text-sm font-semibold rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-50 dark:hover:bg-zinc-600 transition-all disabled:opacity-75 disabled:cursor-wait"
                        >
                            <GoogleIcon className="h-5 w-5" />
                            {isGoogleLoading ? 'Signing in...' : (isLogin ? 'Sign in with Google' : 'Sign up with Google')}
                        </button>

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-zinc-300 dark:border-zinc-600" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="bg-white dark:bg-zinc-800 px-2 text-zinc-500 dark:text-zinc-400">{isLogin ? 'Or log in with your email' : 'Or sign up with your email'}</span>
                            </div>
                        </div>

                        <form className="space-y-6 pt-4" onSubmit={handleSubmit}>
                             <div>
                                <div className="relative">
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        disabled={isGoogleLoading}
                                        className={`peer relative block w-full appearance-none rounded-md border bg-transparent px-3 py-3 text-zinc-900 dark:text-zinc-50 focus:z-10 focus:outline-none sm:text-sm transition-colors disabled:bg-zinc-100 dark:disabled:bg-zinc-700 ${
                                            errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-zinc-300 dark:border-zinc-600 focus:border-purple-500 focus:ring-purple-500'
                                        }`}
                                        placeholder=" "
                                    />
                                    <label
                                        htmlFor="email"
                                        className="pointer-events-none absolute left-3 top-3.5 origin-[0] -translate-y-8 scale-75 transform text-sm text-zinc-500 dark:text-zinc-400 duration-150 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-3 peer-focus:-translate-y-8 peer-focus:scale-75 peer-focus:text-purple-600 dark:peer-focus:text-purple-400 bg-white dark:bg-zinc-800 px-1"
                                    >
                                        Email address
                                    </label>
                                </div>
                                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                            </div>
                            <div>
                                <div className="relative">
                                    <input
                                        id="password"
                                        name="password"
                                        type={showPassword ? 'text' : 'password'}
                                        autoComplete={isLogin ? "current-password" : "new-password"}
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                        disabled={isGoogleLoading}
                                        className={`peer relative block w-full appearance-none rounded-md border bg-transparent px-3 py-3 pr-10 text-zinc-900 dark:text-zinc-50 focus:z-10 focus:outline-none sm:text-sm transition-colors disabled:bg-zinc-100 dark:disabled:bg-zinc-700 ${
                                            errors.password ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-zinc-300 dark:border-zinc-600 focus:border-purple-500 focus:ring-purple-500'
                                        }`}
                                        placeholder=" "
                                    />
                                    <label
                                        htmlFor="password"
                                        className="pointer-events-none absolute left-3 top-3.5 origin-[0] -translate-y-8 scale-75 transform text-sm text-zinc-500 dark:text-zinc-400 duration-150 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-3 peer-focus:-translate-y-8 peer-focus:scale-75 peer-focus:text-purple-600 dark:peer-focus:text-purple-400 bg-white dark:bg-zinc-800 px-1"
                                    >
                                        Password
                                    </label>
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 z-20 flex items-center pr-3 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                        disabled={isGoogleLoading}
                                    >
                                        {showPassword ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                    </button>
                                </div>
                                {!isLogin && formData.password && <PasswordStrengthIndicator strength={passwordStrength} />}
                                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                            </div>

                            {!isLogin && (
                                <div>
                                    <div className="relative">
                                        <input
                                            id="confirm-password"
                                            name="confirmPassword"
                                            type={showConfirmPassword ? 'text' : 'password'}
                                            autoComplete="new-password"
                                            required
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            disabled={isGoogleLoading}
                                            className={`peer relative block w-full appearance-none rounded-md border bg-transparent px-3 py-3 pr-10 text-zinc-900 dark:text-zinc-50 focus:z-10 focus:outline-none sm:text-sm transition-colors disabled:bg-zinc-100 dark:disabled:bg-zinc-700 ${
                                                errors.confirmPassword ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-zinc-300 dark:border-zinc-600 focus:border-purple-500 focus:ring-purple-500'
                                            }`}
                                            placeholder=" "
                                        />
                                        <label
                                          htmlFor="confirm-password"
                                          className="pointer-events-none absolute left-3 top-3.5 origin-[0] -translate-y-8 scale-75 transform text-sm text-zinc-500 dark:text-zinc-400 duration-150 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-3 peer-focus:-translate-y-8 peer-focus:scale-75 peer-focus:text-purple-600 dark:peer-focus:text-purple-400 bg-white dark:bg-zinc-800 px-1"
                                        >
                                            Confirm Password
                                        </label>
                                         <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="absolute inset-y-0 right-0 z-20 flex items-center pr-3 text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
                                            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                                            disabled={isGoogleLoading}
                                        >
                                            {showConfirmPassword ? <EyeOffIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                        </button>
                                    </div>
                                    {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
                                </div>
                            )}

                            {isLogin && (
                                <div className="flex items-center justify-end">
                                    <div className="text-sm">
                                        <a href="#" className={`font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300 ${isGoogleLoading ? 'pointer-events-none' : ''}`}>
                                            Forgot password?
                                        </a>
                                    </div>
                                </div>
                            )}

                             <div>
                                <button
                                    type="submit"
                                    disabled={isFormInvalid() || isGoogleLoading}
                                    className="group relative flex w-full justify-center rounded-md border border-transparent bg-gradient-to-r from-purple-600 to-pink-500 py-3 px-4 text-sm font-semibold text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isLogin ? 'Log In' : 'Create Account'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="text-center text-sm text-zinc-600 dark:text-zinc-400">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        disabled={isGoogleLoading}
                        className="font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400 dark:hover:text-purple-300 ml-1 disabled:opacity-75 disabled:cursor-wait"
                    >
                        {isLogin ? 'Sign up' : 'Log in'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;