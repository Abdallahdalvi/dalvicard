import * as React from 'react';
import { useState, useEffect } from 'react';
import { supabase } from './supabase';
import { Grid, Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';

export interface CustomUser {
  id: string;
  email: string;
}

interface AuthWrapperProps {
  children: (user: CustomUser) => React.ReactNode;
}

const AuthWrapper: React.FC<AuthWrapperProps> = ({ children }) => {
  const [session, setSession] = useState<CustomUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    // Check custom local session
    const localUser = localStorage.getItem('dalvicard_custom_user');
    if (localUser) {
      try {
        setSession(JSON.parse(localUser));
      } catch (e) {}
    }
    setLoading(false);

    // Provide a global logout function that App.tsx can use
    (window as any).customLogout = () => {
      localStorage.removeItem('dalvicard_custom_user');
      setSession(null);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (authMode === 'signup') {
        const { data: existing } = await supabase.from('cards_auth').select('id').eq('email', email).maybeSingle();
        if (existing) throw new Error('User already exists');

        const { data, error } = await supabase.from('cards_auth').insert({ email, password }).select().single();
        if (error) throw error;
        
        const userObj = { id: data.id, email: data.email };
        localStorage.setItem('dalvicard_custom_user', JSON.stringify(userObj));
        setSession(userObj);
      } else {
        const { data, error } = await supabase.from('cards_auth').select('id, email, password').eq('email', email).maybeSingle();
        if (error) throw error;
        if (!data || data.password !== password) throw new Error('Invalid email or password');
        
        const userObj = { id: data.id, email: data.email };
        localStorage.setItem('dalvicard_custom_user', JSON.stringify(userObj));
        setSession(userObj);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="auth-loading">
        <Loader2 size={32} className="spin-icon" />
        <p>Loading DalviCard...</p>
      </div>
    );
  }

  if (session) {
    return <>{children(session)}</>;
  }


  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <Grid size={28} color="#2563EB" />
          <h1>DalviCard CRM</h1>
          <p>AI-Powered Business Card Scanner</p>
        </div>

        <div className="auth-tabs">
          <button 
            className={`auth-tab ${authMode === 'login' ? 'active' : ''}`}
            onClick={() => { setAuthMode('login'); setError(''); }}
          >
            Sign In
          </button>
          <button 
            className={`auth-tab ${authMode === 'signup' ? 'active' : ''}`}
            onClick={() => { setAuthMode('signup'); setError(''); }}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <Mail size={16} className="auth-field-icon" />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div className="auth-field">
            <Lock size={16} className="auth-field-icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button type="submit" className="auth-submit" disabled={submitting}>
            {submitting ? (
              <Loader2 size={18} className="spin-icon" />
            ) : (
              <>
                {authMode === 'login' ? 'Sign In' : 'Create Account'}
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <p className="auth-footer-text">
          {authMode === 'login' 
            ? "Don't have an account? " 
            : "Already have an account? "}
          <span 
            className="auth-link"
            onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setError(''); }}
          >
            {authMode === 'login' ? 'Sign Up' : 'Sign In'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default AuthWrapper;
