import React, { useState } from 'react';

const Login = ({ onLoginSuccess, switchToSignup }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed! Please check your credentials.');
      }

      if (data.token) {
        localStorage.setItem('token', data.token);
        // App.jsx ki state ko login success batao
        onLoginSuccess(data.token);
      }

    } catch (err) {
      setError(err.message || 'Failed to fetch server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#070b13] px-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-[#111827] border border-gray-800 shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-emerald-400 mb-2">MemberHub</h2>
        <p className="text-center text-gray-400 text-sm mb-6">Apne account mein login karein</p>

        {error && (
          <div className="mb-4 p-3 bg-red-950/50 border border-red-500/50 rounded-lg text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-1" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="rahul123@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-[#0e111a] border border-gray-700 text-white focus:outline-none focus:border-emerald-500 transition-all text-base"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-1" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="•••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-[#0e111a] border border-gray-700 text-white focus:outline-none focus:border-emerald-500 transition-all text-base"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-2 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-all duration-200 disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* State trigger for Signup */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Naye user hain?{' '}
          <button
            type="button"
            onClick={switchToSignup}
            className="text-emerald-400 hover:underline font-semibold bg-transparent border-none cursor-pointer focus:outline-none"
          >
            Account Banayein
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;