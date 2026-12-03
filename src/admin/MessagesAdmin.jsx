import { useEffect, useState } from 'react';
import { apiFetch } from './api';

const STATUS_LABELS = { new: 'جديد', read: 'تم الاطلاع', done: 'تمت المتابعة' };
const STATUS_STYLES = {
  new: 'bg-orange-100 text-orange-800',
  read: 'bg-slate-100 text-slate-700',
  done: 'bg-emerald-100 text-emerald-800',
};

// يحوّل الرقم المصري لصيغة واتساب الدولية
function whatsappLink(phone) {
  let digits = String(phone || '').replace(/\D/g, '');
  if (digits.startsWith('00')) digits = digits.slice(2);
  else if (digits.startsWith('0')) digits = `20${digits.slice(1)}`;
  return `https://wa.me/${digits}`;
}

export default function MessagesAdmin({ onCountChange }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const report = (list) => onCountChange?.(list.filter((m) => m.status === 'new').length);

  const load = async () => {
    try {
      const data = await apiFetch('/admin/messages');
      const list = Array.isArray(data) ? data : data?.data ?? [];
      setMessages(list);
      report(list);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const changeStatus = async (m, status) => {
    setError('');
    try {
      await apiFetch(`/admin/messages/${m.id}`, { method: 'PATCH', body: { status } });
      const list = messages.map((x) => (x.id === m.id ? { ...x, status } : x));
      setMessages(list);
      report(list);
    } catch (e) { setError(e.message); }
  };

  const remove = async (m) => {
    if (!window.confirm(`تحذف طلب "${m.full_name}"؟`)) return;
    setError('');
    try {
      await apiFetch(`/admin/messages/${m.id}`, { method: 'DELETE' });
      const list = messages.filter((x) => x.id !== m.id);
      setMessages(list);
      report(list);
    } catch (e) { setError(e.message); }
  };

  if (loading) return <p className="text-slate-500">جاري التحميل...</p>;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold font-heading">طلبات التواصل</h2>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {messages.length === 0 && <p className="text-slate-500 py-6 text-center">لا توجد طلبات بعد</p>}

      {messages.map((m) => (
        <article
          key={m.id}
          className={`rounded-xl border p-4 space-y-3 ${m.status === 'new' ? 'border-survey-orange bg-orange-50/40' : 'border-slate-200'}`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-navy-900">{m.full_name}</h3>
              <p className="text-xs text-slate-500">
                {m.created_at ? new Date(m.created_at).toLocaleString('ar-EG') : ''}
              </p>
            </div>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLES[m.status] || STATUS_STYLES.read}`}>
              {STATUS_LABELS[m.status] || m.status}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-slate-700">
            <p><span className="text-slate-500">الهاتف: </span><span dir="ltr" className="font-mono">{m.phone}</span></p>
            <p><span className="text-slate-500">الجهة: </span>{m.organization || 'غير محدد'}</p>
            <p><span className="text-slate-500">نوع الطلب: </span>{m.request_type || 'غير محدد'}</p>
            <p><span className="text-slate-500">الموقع: </span>{m.location || 'غير محدد'}</p>
          </div>

          <p className="text-sm text-slate-800 whitespace-pre-line bg-slate-50 rounded-lg p-3">{m.details}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={whatsappLink(m.phone)} target="_blank" rel="noopener noreferrer"
              className="bg-[#128C7E] text-white text-sm font-bold rounded-lg px-4 py-2"
            >
              واتساب
            </a>
            <a href={`tel:${m.phone}`} className="border border-slate-300 text-sm font-semibold rounded-lg px-4 py-2">اتصال</a>
            <select
              value={m.status}
              onChange={(e) => changeStatus(m, e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
            >
              <option value="new">جديد</option>
              <option value="read">تم الاطلاع</option>
              <option value="done">تمت المتابعة</option>
            </select>
            <button onClick={() => remove(m)} className="text-red-600 font-bold text-sm mr-auto">حذف</button>
          </div>
        </article>
      ))}
    </div>
  );
}