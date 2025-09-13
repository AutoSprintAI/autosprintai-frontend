// src/App.jsx

import React, { useState, useEffect, useCallback } from 'react';
import { 
  onAuthStateChanged,
  getIdToken,
} from 'firebase/auth';
import { auth, signUpWithEmail, signInWithEmail, signOutUser } from './services/firebase';
import Login from './components/Login';

// ================================================================================================
// --- Core App Component ---
// ================================================================================================
export default function App() {
  const [page, setPage] = useState('home');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser && !currentUser.isAnonymous) {
        setUser(currentUser);
        setPage('dashboard');
      } else {
        setUser(null);
        if (page === 'dashboard') setPage('home');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [page]);

  const handleSignOut = async () => {
    try {
      await signOutUser();
      setPage('home');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-xl font-semibold">Loading...</div>
      </div>
    );
  }

  const renderPage = () => {
    switch (page) {
      case 'login': return <LoginPage setPage={setPage} />;
      case 'signup': return <SignupPage setPage={setPage} />;
      case 'dashboard': return <DashboardPage user={user} handleSignOut={handleSignOut} />;
      default: return <HomePage setPage={setPage} />;
    }
  };

  return (
    <div className="bg-white">
      <AppNavbar setPage={setPage} user={user} handleSignOut={handleSignOut} currentPage={page} />
      <main>{renderPage()}</main>
    </div>
  );
}

// ================================================================================================
// --- Page Components ---
// ================================================================================================

const DashboardPage = ({ user, handleSignOut }) => {
  const [activeTab, setActiveTab] = useState('autoReply');
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Dashboard content here */}
    </div>
  );
};

const HomePage = ({ setPage }) => (
  <section id="hero" className="bg-gray-50 text-center py-20 md:py-32">
    <div className="container mx-auto px-4">
      <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900">
        Automate Your WhatsApp Marketing & Support.
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
        Engage thousands of customers with powerful bulk messaging and instant auto-replies.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row sm:justify-center gap-4">
        <button
          onClick={() => setPage('signup')}
          className="px-8 py-3 text-lg font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Get Started for ₹999/month
        </button>
      </div>
      <p className="mt-6 text-sm text-gray-600">
        Already have an account?{' '}
        <button onClick={() => setPage('login')} className="font-medium text-blue-600 hover:text-blue-500">
          Log in
        </button>
      </p>
    </div>
  </section>
);

const SignupPage = ({ setPage }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    try {
      await signUpWithEmail(email, password);
    } catch {
      setError('Failed to create account. Email might already be in use.');
    }
  };

  return (
    <AuthFormContainer title="Create a new account" setPage={setPage} type="signup">
      <form onSubmit={handleSignup} className="mt-8 space-y-6">
        <input type="email" placeholder="Email address" value={email}
          onChange={(e) => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" />
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" />
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <button type="submit" className="w-full py-2 px-4 bg-blue-600 text-white rounded-md">
          Sign up
        </button>
      </form>
    </AuthFormContainer>
  );
};

const LoginPage = ({ setPage }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await signInWithEmail(email, password);
    } catch {
      setError('Failed to log in. Please check credentials.');
    }
  };

  return (
    <AuthFormContainer title="Log in to your account" setPage={setPage} type="login">
      <form onSubmit={handleLogin} className="mt-8 space-y-6">
        <input type="email" placeholder="Email address" value={email}
          onChange={(e) => setEmail(e.target.value)} className="w-full border rounded px-3 py-2" />
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" />
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <button type="submit" className="w-full py-2 px-4 bg-blue-600 text-white rounded-md">
          Log in
        </button>
      </form>
      <div className="mt-6">
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-gray-50 text-gray-500">Or continue with</span>
        </div>
        <div className="mt-6">
          <Login />
        </div>
      </div>
    </AuthFormContainer>
  );
};

// ================================================================================================
// --- UI Components ---
// ================================================================================================
const AppNavbar = ({ setPage, user, handleSignOut }) => (
  <nav className="bg-white shadow-sm sticky top-0 z-50">
    <div className="container mx-auto px-4 flex justify-between items-center py-4">
      <h1 className="text-lg font-bold">AutoSprintAI</h1>
      <div className="space-x-4">
        {user ? (
          <button onClick={handleSignOut} className="text-sm text-red-500">Sign Out</button>
        ) : (
          <>
            <button onClick={() => setPage('login')} className="text-sm text-blue-600">Login</button>
            <button onClick={() => setPage('signup')} className="text-sm text-blue-600">Signup</button>
          </>
        )}
      </div>
    </div>
  </nav>
);

const AuthFormContainer = ({ title, children }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
    <div className="max-w-md w-full space-y-8">
      <h2 className="text-center text-2xl font-bold text-gray-900">{title}</h2>
      {children}
    </div>
  </div>
);
