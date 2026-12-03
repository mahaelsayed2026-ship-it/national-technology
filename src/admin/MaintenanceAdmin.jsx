import { useEffect, useState } from 'react';
import { apiFetch } from './api';

const EMPTY = {
  id: null, name: '', category: 'survey', service_type: 'صيانة',
  description: '', service_date: '', sort_order: 0, is_active: true,
  images: [], image_urls: [],
};

const CATEGORIES = { survey: 'أجهزة مساحية', measuring: 'أجهزة القياس والليزر' };
const SERVICE_TYPES = ['صيانة', 'معايرة', 'إصلاح'];

const list = (r) => (Array.isArray(r) ? r : r?.data ?? []);
const inputCls = 'w-full border border-slate-300 rounded-lg px-3 py-2 bg-white';

function Field({ label, children, className = '' }) {
  return (
    <label className={`block space-y-1 ${className}`}>
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export default function MaintenanceAdmin() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState(null);
  const [newFiles, setNewFiles] = useState([]);
  const [removed, setRemoved] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => setRecords(list(await apiFetch('/admin/maintenance')));
  useEffect(() => { load().catch((e) => setError(e.message)); }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const openNew = () => { setNewFiles([]); setRemoved([]); setError(''); setForm({ ...EMPTY }); };
  const openEdit = (r) => {
    setNewFiles([]); setRemoved([]); setError('');
    setForm({
      ...EMPTY, ...r,
      description: r.description ?? '',
      service_date: r.service_date ?? '',
      images: r.images ?? [],
      image_urls: r.image_urls ?? [],
    });
  };

  const keptCount = form ? form.images.filter((p) => !removed.includes(p)).length : 0;
  const toggleRemove = (p) => setRemoved((rm) => (rm.includes(p) ? rm.filter((x) => x !== p) : [...rm, p]));

  const pickFiles = (e) => {
    const picked = Array.from(e.target.files || []);
    setNewFiles((prev) => [...prev, ...picked].slice(0, 6 - keptCount));
    e.target.value = '';
  };

  const save = async (e) => {
    e.preventDefault();
    setError(''); setSaving(true);
    try {
      const fd = new FormData();
      ['name', 'category', 'service_type', 'description', 'service_date', 'sort_order']
        .forEach((k) => fd.append(k, form[k] ?? ''));
      fd.append('is_active', form.is_active ? 1 : 0);
      newFiles.forEach((f) => fd.append('images[]', f));
      removed.forEach((p) => fd.append('remove_images[]', p));

      if (form.id) {
        fd.append('_method', 'PUT');
        await apiFetch(`/admin/maintenance/${form.id}`, { method: 'POST', body: fd });
      } else {
        await apiFetch('/admin/maintenance', { method: 'POST', body: fd });
      }
      setForm(null);
      await load();
    } catch (err) {
      const first = err.errors ? Object.values(err.errors).flat()[0] : null;
      setError(first || err.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm(`تحذف "${r.name}"؟`)) return;
    try {
      await apiFetch(`/admin/maintenance/${r.id}`, { method: 'DELETE' });
      await load();
    } catch (err) { setError(err.message); }
  };

  /* ---------- الفورم ---------- */
  if (form) {
    return (
      <form onSubmit={save} className="space-y-4">
        <h2 className="text-xl font-extrabold font-heading">
          {form.id ? 'تعديل جهاز تمت صيانته' : 'إضافة جهاز تمت صيانته'}
        </h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="اسم الجهاز">
            <input className={inputCls} value={form.name} onChange={(e) => set('name', e.target.value)} required />
          </Field>
          <Field label="القسم">
            <select className={inputCls} value={form.category} onChange={(e) => set('category', e.target.value)}>
              {Object.entries(CATEGORIES).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </Field>
          <Field label="نوع الخدمة">
            <select className={inputCls} value={form.service_type} onChange={(e) => set('service_type', e.target.value)}>
              {SERVICE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </Field>
          <Field label="تاريخ الصيانة (اختياري)">
            <input type="date" className={inputCls} value={form.service_date} onChange={(e) => set('service_date', e.target.value)} />
          </Field>
          <Field label="وصف اللي اتعمل" className="sm:col-span-2">
            <textarea rows={3} className={inputCls} value={form.description} onChange={(e) => set('description', e.target.value)} />
          </Field>
          <Field label="الترتيب (الأصغر يظهر الأول)">
            <input type="number" className={inputCls} value={form.sort_order} onChange={(e) => set('sort_order', e.target.value)} />
          </Field>
        </div>

        <div className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">
            الصور (jpg / png / webp، حد أقصى 3 ميجا للصورة، وحتى 6 صور)
          </span>

          {form.images.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {form.images.map((p, i) => (
                <div key={p} className="relative">
                  <img
                    src={form.image_urls[i]}
                    alt=""
                    className={`h-20 w-20 object-cover rounded-lg border ${removed.includes(p) ? 'opacity-30' : ''}`}
                  />
                  <button
                    type="button"
                    onClick={() => toggleRemove(p)}
                    className="absolute -top-2 -left-2 bg-red-600 text-white rounded-full w-6 h-6 text-sm font-bold"
                    title={removed.includes(p) ? 'تراجع' : 'حذف الصورة'}
                  >
                    {removed.includes(p) ? '↺' : '×'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {newFiles.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {newFiles.map((f, i) => (
                <div key={i} className="relative">
                  <img src={URL.createObjectURL(f)} alt="" className="h-20 w-20 object-cover rounded-lg border border-survey-orange" />
                  <button
                    type="button"
                    onClick={() => setNewFiles((fs) => fs.filter((_, idx) => idx !== i))}
                    className="absolute -top-2 -left-2 bg-red-600 text-white rounded-full w-6 h-6 text-sm font-bold"
                  >×</button>
                </div>
              ))}
            </div>
          )}

          {keptCount + newFiles.length < 6 && (
            <label className="inline-flex items-center gap-3 cursor-pointer">
              <span className="bg-navy-900 text-white rounded-lg px-4 py-2 text-sm font-bold">اختر صور</span>
              <input type="file" multiple className="hidden" accept="image/jpeg,image/png,image/webp" onChange={pickFiles} />
            </label>
          )}
        </div>

        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.is_active} onChange={(e) => set('is_active', e.target.checked)} /> ظاهر في الموقع
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button disabled={saving} className="bg-survey-orange text-white font-bold rounded-lg px-5 py-2 disabled:opacity-60">
            {saving ? 'جاري الحفظ...' : 'حفظ'}
          </button>
          <button type="button" onClick={() => setForm(null)} className="border border-slate-300 rounded-lg px-5 py-2">إلغاء</button>
        </div>
      </form>
    );
  }

  /* ---------- القائمة ---------- */
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold font-heading">سجل الصيانة والمعايرة</h2>
        <button onClick={openNew} className="bg-survey-orange text-white font-bold rounded-lg px-4 py-2">+ جهاز جديد</button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm">
          <thead className="text-slate-500 border-b">
            <tr><th className="py-2">الصورة</th><th>الجهاز</th><th>القسم</th><th>الخدمة</th><th>الحالة</th><th /></tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="py-2">
                  {r.image_urls?.[0] && <img src={r.image_urls[0]} alt="" className="h-12 w-12 object-cover rounded" />}
                </td>
                <td className="font-semibold">{r.name}</td>
                <td>{CATEGORIES[r.category] ?? r.category}</td>
                <td>{r.service_type}</td>
                <td>{r.is_active ? 'ظاهر' : 'مخفي'}</td>
                <td className="whitespace-nowrap">
                  <button onClick={() => openEdit(r)} className="text-navy-900 font-bold ml-3">تعديل</button>
                  <button onClick={() => remove(r)} className="text-red-600 font-bold">حذف</button>
                </td>
              </tr>
            ))}
            {records.length === 0 && <tr><td colSpan={6} className="py-6 text-center text-slate-500">لا توجد أجهزة في سجل الصيانة بعد</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}