import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, saveAuth } from '../lib/authClient';

export default function AuthLogin() {
  const [form, setForm] = useState({ email: '', password: '', remember: true });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await login({ email: form.email, password: form.password });
      if (res.error) {
        setError(res.error || 'Login failed');
        return;
      }
      if (res.status && res.status >= 400) {
        setError(res.error || 'Invalid credentials');
        return;
      }
      if (res.token) {
        saveAuth({ token: res.token, user: res.user }, form.remember);
        
        navigate('/role-selection');
        
      } else {
        setError('Unexpected server response');
      }
    } catch (err) {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl border bg-white p-8">
        <h2 className="mb-4 text-2xl font-semibold">Sign in</h2>
        {error && <div className="mb-4 text-sm text-red-600">{error}</div>}
        <label className="block mb-2">
          <span className="text-sm text-slate-700">Email</span>
          <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
        </label>
        <label className="block mb-2">
          <span className="text-sm text-slate-700">Password</span>
          <input name="password" type="password" value={form.password} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
        </label>
        <label className="inline-flex items-center gap-2 mb-4">
          <input type="checkbox" name="remember" checked={form.remember} onChange={handleChange} />
          <span className="text-sm text-slate-700">Remember me</span>
        </label>

        <button disabled={loading} className="w-full rounded-full bg-emerald-700 px-4 py-2 text-white flex items-center justify-center">
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
              </svg>
              Signing in...
            </>
          ) : (
            'Sign in'
          )}
        </button>
      </form>
    </div>
  );
}
