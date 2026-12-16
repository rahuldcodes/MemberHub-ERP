import React, { useState } from 'react';

const Signup = ({ switchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed! Please try again.');
      }

      setSuccess(true);
      alert("🎉 Account successfully ban gaya! Ab login karein.");
      switchToLogin(); // Account bante hi login page par bhej dega

    } catch (err) {
      setError(err.message || 'Server error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#070b13] px-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-[#111827] border border-gray-800 shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-emerald-400 mb-2">MemberHub</h2>
        <p className="text-center text-gray-400 text-sm mb-6">Naya account banayein</p>

        {error && (
          <div className="mb-4 p-3 bg-red-950/50 border border-red-500/50 rounded-lg text-red-200 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-1">Full Name</label>
            <input
              type="text"
              placeholder="Rahul Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-[#0e111a] border border-gray-700 text-white focus:outline-none focus:border-emerald-500 transition-all text-base"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-1">Email Address</label>
            <input
              type="email"
              placeholder="rahul123@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-[#0e111a] border border-gray-700 text-white focus:outline-none focus:border-emerald-500 transition-all text-base"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-semibold mb-1">Password</label>
            <input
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
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Pehle se account hai?{' '}
          <button
            type="button"
            onClick={switchToLogin}
            className="text-emerald-400 hover:underline font-semibold bg-transparent border-none cursor-pointer focus:outline-none"
          >
            Login Karein
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;