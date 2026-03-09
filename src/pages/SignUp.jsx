// src/pages/SignUp.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/common/AuthLayout';
import { PiUsersFourFill } from 'react-icons/pi';
import { FaGoogle } from 'react-icons/fa';

export default function SignUp() {
    const [email, setEmail] = useState('');

    return (
        <AuthLayout>
            {/* Title */}
            <h1 className="text-2xl font-bold text-white text-center">
                Create your account
            </h1>

            {/* Email field */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-white">Email</label>
                <input
                    type="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-4 rounded-xl bg-transparent border border-gray-600 focus:border-blue-500 focus:outline-none text-white placeholder-gray-500 text-sm transition-colors"
                />
            </div>

            {/* Continue button */}
            <button className="w-full py-4 bg-blue-700 hover:bg-blue-600 text-white text-sm font-semibold rounded-full border-none cursor-pointer transition-colors duration-150">
                Continue
            </button>

            {/* OR divider */}
            <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-gray-700" />
                <span className="text-xs text-gray-500 font-medium">OR</span>
                <div className="flex-1 h-px bg-gray-700" />
            </div>

            {/* Sign up with Passkey */}
            <button className="w-full flex items-center justify-center gap-3 py-4 bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold rounded-full border-none cursor-pointer transition-colors duration-150">
                <PiUsersFourFill className="w-5 h-5" />
                Sign up with Passkey
            </button>

            {/* Sign up with Google */}
            <button className="w-full flex items-center justify-center gap-3 py-4 bg-gray-800 hover:bg-gray-700 text-white text-sm font-semibold rounded-full border-none cursor-pointer transition-colors duration-150">
                <FaGoogle className="w-4 h-4" />
                Sign up with Google
            </button>

            {/* Sign in link */}
            <p className="text-center text-sm text-gray-500">
                Already have an account?{' '}
                <Link to="/signin" className="text-blue-400 hover:underline font-medium">
                    Sign in
                </Link>
            </p>
        </AuthLayout>
    );
}