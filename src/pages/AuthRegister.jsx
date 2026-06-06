import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register, saveAuth } from '../lib/authClient';

const roles = [
  { id: 'artisan', label: 'Artisan' },
  { id: 'volunteer', label: 'Volunteer' },
  { id: 'customer', label: 'Customer' },
];

export default function AuthRegister() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!form.name || !form.email || !form.password) return setError('Please fill all required fields');
    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    if (!form.role) return setError('Please select a role');
    setLoading(true);
    try {
      const res = await register({ name: form.name, email: form.email, password: form.password, role: form.role });
      if (res.error) return setError(res.error);
      if (res.status && res.status >= 400) return setError(res.error || 'Registration failed');
      if (res.token) {
        saveAuth({ token: res.token, user: res.user });
        const destinationByRole = {
          artisan: '/artisan-dashboard',
          volunteer: '/volunteer-dashboard',
          customer: '/customer-dashboard',
        };
        const dest = destinationByRole[res.user?.role] || '/role-selection';
        navigate(dest);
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
        <h2 className="mb-4 text-2xl font-semibold">Create an account</h2>
        {error && <div className="mb-4 text-sm text-red-600">{error}</div>}
        <label className="block mb-2">
          <span className="text-sm text-slate-700">Full name</span>
          <input name="name" value={form.name} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
        </label>
        <label className="block mb-2">
          <span className="text-sm text-slate-700">Email</span>
          <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
        </label>
        <label className="block mb-2">
          <span className="text-sm text-slate-700">Password</span>
          <input name="password" type="password" value={form.password} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
        </label>
        <label className="block mb-2">
          <span className="text-sm text-slate-700">Confirm password</span>
          <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2" />
        </label>

        <label className="block mb-4">
          <span className="text-sm text-slate-700">Role</span>
          <select name="role" value={form.role} onChange={handleChange} className="mt-1 w-full rounded-md border px-3 py-2">
            <option value="">Select your role</option>
            {roles.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
        </label>

        <button disabled={loading} className="w-full rounded-full bg-emerald-700 px-4 py-2 text-white flex items-center justify-center">
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
              </svg>
              Creating...
            </>
          ) : (
            'Create account'
          )}
        </button>
      </form>
    </div>
  );
}
