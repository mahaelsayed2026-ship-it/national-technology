import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, setToken } from './api';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await apiFetch('/login', {
        method: 'POST',
        body: { email, password },
        auth: false,
      });
      setToken(data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.status === 429 ? 'محاولات كتير، استنى دقيقة وجرب تاني' : 'البريد أو كلمة المرور غلط');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen bg-navy-950 flex items-center justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-sm bg-white rounded-2xl p-6 space-y-4 shadow-xl">
        <h1 className="text-xl font-extrabold font-heading text-navy-900">لوحة التحكم</h1>
        <input
          type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder="البريد الإلكتروني" dir="ltr"
          className="w-full border border-slate-300 rounded-lg px-3 py-2"
        />
        <input
          type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
          placeholder="كلمة المرور" dir="ltr"
          className="w-full border border-slate-300 rounded-lg px-3 py-2"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          disabled={loading}
          className="w-full bg-survey-orange hover:bg-survey-orange-bright text-white font-bold rounded-lg py-2 disabled:opacity-60"
        >
          {loading ? 'جاري الدخول...' : 'دخول'}
        </button>
      </form>
    </div>
  );
}