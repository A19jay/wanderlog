import { useState } from 'react';
import { login } from '../../api/auth';
import { useAuth } from '../../hooks/useAuth';

export const LoginForm = ({ onSuccess, onToggle }) => {
  const [email, setEmail] = useState('eve.holt@reqres.in');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login: authLogin } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required');
      return;
    }

    setLoading(true);

    const result = await login(email, password);

    if (result.success) {
      authLogin(
        { id: result.data.id, email: email.trim() },
        result.data.token
      );
      onSuccess();
    } else {
      setError(result.error || 'Login failed. Please try again.');
    }

    setLoading(false);
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-2xl max-w-md w-full">
      <div className="text-center mb-8">
        <span className="text-6xl block mb-3">🌍</span>
        <h1 className="text-3xl font-bold text-teal-600">WanderLog</h1>
        <p className="text-gray-600 mt-2 text-sm">Your journey. Your bucket list.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
            placeholder="eve.holt@reqres.in"
            disabled={loading}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-transparent transition"
              placeholder="password"
              disabled={loading}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
              disabled={loading}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-4 py-3 rounded">
            <p className="text-sm font-medium">⚠️ {error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-teal-600 text-white py-2.5 rounded-lg font-semibold hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
        >
          {loading ? '⏳ Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-gray-600">
        Don't have an account?{' '}
        <button
          onClick={onToggle}
          disabled={loading}
          className="text-teal-600 font-semibold hover:underline cursor-pointer disabled:opacity-50"
        >
          Create one
        </button>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-xs text-gray-600 text-center font-medium mb-2">
          ✅ Try Any Email + Password
        </p>
        <div className="bg-teal-50 p-3 rounded text-xs text-gray-700 space-y-1">
          <p><strong>Demo Email:</strong> eve.holt@reqres.in</p>
          <p><strong>Demo Password:</strong> password</p>
          <p className="text-gray-500 mt-2">Or use your custom credentials</p>
        </div>
      </div>
    </div>
  );
};