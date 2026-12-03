import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { apiFetch, getToken, setToken } from './api';
import AdminLogin from './AdminLogin';
import ProductsAdmin from './ProductsAdmin';
import RentalsAdmin from './RentalsAdmin';
import MaintenanceAdmin from './MaintenanceAdmin';
import SlidesAdmin from './SlidesAdmin';
import ArticlesAdmin from './ArticlesAdmin';
import MessagesAdmin from './MessagesAdmin';

function AdminHome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('products');
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    if (!getToken()) { navigate('/admin/login'); return; }
    apiFetch('/me')
      .then(setUser)
      .catch(() => { setToken(null); navigate('/admin/login'); });
  }, [navigate]);

  // عدّاد الطلبات الجديدة يظهر من أول ما تفتح الأدمن
  useEffect(() => {
    if (!user) return;
    apiFetch('/admin/messages')
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.data ?? [];
        setNewCount(list.filter((m) => m.status === 'new').length);
      })
      .catch(() => { /* ignore */ });
  }, [user]);

  const logout = async () => {
    try { await apiFetch('/logout', { method: 'POST' }); } catch { /* ignore */ }
    setToken(null);
    navigate('/admin/login');
  };

  if (!user) return <div dir="rtl" className="p-8">جاري التحميل...</div>;

  const tabs = [
    { id: 'products', label: 'المنتجات' },
    { id: 'rentals', label: 'الإيجارات' },
    { id: 'maintenance', label: 'الصيانة' },
    { id: 'slides', label: 'صور السلايدر' },
    { id: 'articles', label: 'المقالات' },
    { id: 'messages', label: 'الرسائل', badge: newCount },
  ];

  return (
    <div dir="rtl" className="min-h-screen bg-slate-100 p-4 sm:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl p-4 sm:p-6 shadow space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-extrabold font-heading">أهلاً {user.name}</h1>
          <button onClick={logout} className="bg-navy-900 text-white rounded-lg px-4 py-2 text-sm">
            تسجيل خروج
          </button>
        </div>

        <nav className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 ${
                tab === t.id ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t.label}
              {t.badge > 0 && (
                <span className="bg-survey-orange text-white text-xs rounded-full px-2 py-0.5">{t.badge}</span>
              )}
            </button>
          ))}
        </nav>

        {tab === 'products' && <ProductsAdmin />}
        {tab === 'rentals' && <RentalsAdmin />}
        {tab === 'maintenance' && <MaintenanceAdmin />}
        {tab === 'slides' && <SlidesAdmin />}
        {tab === 'articles' && <ArticlesAdmin />}
        {tab === 'messages' && <MessagesAdmin onCountChange={setNewCount} />}
      </div>
    </div>
  );
}

export default function AdminApp() {
  return (
    <Routes>
      <Route path="login" element={<AdminLogin />} />
      <Route index element={<AdminHome />} />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}