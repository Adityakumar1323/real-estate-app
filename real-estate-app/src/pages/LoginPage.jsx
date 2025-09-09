import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from "firebase/auth"; 
import { auth } from '../services/firebase';

// --- IMAGE & ICON IMPORTS ---
import loginImage from '../assets/8e0e46ebc055e0ae11f8dbd5e2a93760b6dc766a.png'; 
import AppleIcon from '../assets/OIP (3).jpg';
import FacebookIcon from '../assets/OIP (1).jpg'; 
import GoogleIcon from '../assets/OIP (2).jpg';

// --- SVG HELPER COMPONENTS ---
const BackArrowIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

const LogoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2 2v10a1 1 S0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);

const MailIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const EyeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const EyeSlashIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
);

const LoginPage = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false)

    const handleLogin = async (event) => {
        event.preventDefault();
        setError('');

        try {
            // This signs the user in with Firebase
            await signInWithEmailAndPassword(auth, email, password);
            // Redirect to homepage on success
            navigate('/'); 
        } catch (error) {
            console.error("Error signing in:", error);
            setError("Failed to log in. Please check your email and password.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="max-w-5xl w-full bg-white rounded-2xl shadow-lg flex flex-col">
                
                <header className="p-6 border-b border-gray-200">
                     <div className="flex justify-between items-center">
                        <Link to="/">
                            <button className="flex items-center text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-full px-4 py-2 hover:bg-gray-50">
                                <BackArrowIcon />
                                Back to Homepage
                            </button>
                        </Link>
                        <div className="flex items-center space-x-2">
                            <LogoIcon />
                            <span className="font-extrabold text-xl text-gray-800">PropBot</span>
                        </div>
                        <Link to="/">
                            <button className="text-sm font-medium text-white bg-blue-800 rounded-full px-6 py-2 hover:bg-blue-900">
                                About Us
                            </button>
                        </Link>
                    </div>
                </header>
                
                <main className="flex flex-1">
                    {/* Left Column: Form */}
                    <div className="w-full lg:w-1/3 p-8 md:p-12">
                        {/* FIX #2: Removed invalid font class */}
                        <h2 className="text-3xl font-bold text-gray-900 mb-8">Log In</h2>
                        <form className="space-y-6" onSubmit={handleLogin}>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                                <div className="mt-1 relative">
                                    <input 
                                id="email" 
                                type="email" 
                                required 
                                placeholder="Enter Your Email Id"
                                value={email} // Displays the current email state
                                onChange={(e) => setEmail(e.target.value)} // Updates the state on every keystroke
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500" 
                            />
                                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center"><MailIcon /></div>
                                </div>
                            </div>
                            <div>
    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
    <div className="mt-1 relative">
        <input 
            id="password" 
            name="password" 
            type={showPassword ? "text" : "password"} 
            required 
            placeholder="Enter Your Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500"
        />
        <button 
            type="button" 
            className="absolute inset-y-0 right-0 pr-4 flex items-center" 
            onClick={() => setShowPassword(!showPassword)}
        >
            {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
        </button>
    </div>

                            </div>
                            
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">Remember Me</label>
                                </div>
                                <div className="text-sm">
                                    <a href="#" className="font-DM Sans text-[#A81212] ">Forgot Password?</a>
                                </div>
                            </div>

                            <div>
                                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-lg font-bold text-white bg-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                                    Log In
                                </button>
                            </div>
                        </form>

                        <div className="mt-8">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-300" />
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-white text-gray-500">OR CONTINUE WITH</span>
                                </div>
                            </div>
                            
                            <div className="mt-6 flex justify-center gap-4">
                                <button className="w-12 h-12 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50">
                                    <img src={AppleIcon} alt="Apple login" className="h-full w-full object-contain" />
                                </button>
                                <button className="w-12 h-12 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 p-2">
                                    <img src={FacebookIcon} alt="Facebook login" className="h-full w-full object-contain" />
                                </button>
                                <button className="w-12 h-12 border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-50 p-2">
                                    <img src={GoogleIcon} alt="Google login" className="h-full w-full object-contain" />
                                </button>
                            </div>
                        </div>

                        <p className="mt-8 text-center text-sm text-gray-600">
                            Doesn't have an account?{' '}
                            <Link to="/signup/Register" className="font-medium text-blue-600 hover:text-blue-500">
                                Create One
                            </Link>
                        </p>
                    </div>

                    {/* Right Column: Image */}
                    <div className="hidden lg:block lg:w-2/3">
                        <img
                            className="w-full h-full object-cover rounded-r-2xl"
                            src={loginImage}
                            alt="Modern house"
                        />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default LoginPage;