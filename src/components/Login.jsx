// src/components/Login.jsx

import React from 'react';
import { signInWithGoogle, signInWithFacebook } from '../services/firebase'; // Correctly imports from your service

const Login = () => {
  return (
    <div className="grid grid-cols-1 gap-3">
        <button 
          onClick={signInWithGoogle} 
          className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
        >
            Sign in with Google
        </button>
        <button 
          onClick={signInWithFacebook} 
          className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
        >
            Sign in with Facebook
        </button>
    </div>
  );
};

export default Login;