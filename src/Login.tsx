import React from 'react';
import { supabase } from './supabase';
import { motion } from 'framer-motion';

interface LoginProps {
    onSkip?: (user: any) => void;
}

const Login: React.FC<LoginProps> = ({ onSkip }) => {
    const handleLogin = async () => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: window.location.origin,
                    queryParams: {
                        access_type: 'offline',
                        prompt: 'consent',
                    },
                },
            });
            if (error) throw error;
        } catch (error) {
            console.error("Login failed", error);
            alert("Login failed. Please check your Supabase Auth settings.");
        }
    };

    const handleSkip = () => {
        if (onSkip) {
            // Mock a guest user for testing
            onSkip({
                id: 'guest',
                email: 'guest@dalvicard.demo',
                user_metadata: {
                    full_name: 'Guest Tester',
                    avatar_url: ''
                }
            });
        }
    };

    return (
        <div className="login-screen">
            <motion.div 
                className="login-card card"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                <div className="login-glow"></div>
                <h1 className="login-title">DalviCard</h1>
                <p className="login-subtitle">Collaborative event leads, powered by Supabase.</p>
                
                <button className="login-btn" onClick={handleLogin}>
                    <img 
                      src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" 
                      alt="Google" 
                      width="20" 
                    />
                    Sign in with Google
                </button>

                <div className="login-separator">
                    <span>or</span>
                </div>

                <button className="btn-ghost skip-btn" onClick={handleSkip}>
                    Skip for testing (Demo Mode)
                </button>
            </motion.div>
        </div>
    );
};

export default Login;
