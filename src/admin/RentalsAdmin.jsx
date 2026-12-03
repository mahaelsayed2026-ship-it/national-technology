import { useEffect, useState } from 'react';
import { apiFetch } from './api';

const EMPTY = {
  id: null, name: '', type: '', highlight: '', rate_display: '',
  sort_order: 0, is_active: true, includes: [],
};

const list = (r) => (Array.isArray(r) ? r : r?.data ?? []);
const inputCls = 'w-full border border-slate-300 rounded-lg px-3 py-2 bg-white';

function Field({ label, children }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export default function RentalsAdmin() {
  const [rentals, setRentals] = useState([]);
  const [form, setForm] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => setRentals(list(await apiFetch('/admin/rentals')));
  useEffect(() => { load().catch((e) => setError(e.message)); }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const openNew = () => { setImageFile(null); setError(''); setForm({ ...EMPTY }); };
  const openEdit = (r) => {
    setImageFile(null); setError('');
    setForm({ ...EMPTY, ...r, includes: Array.isArray(r.includes) ? r.includes : [] });
  };

  const setInc = (i, v) => setForm((f) => ({ ...f, includes: f.includes.map((x, idx) => (idx === i ? v : x)) }));
  const addInc = () => setForm((f) => ({ ...f, includes: [...f.includes, ''] }));
  const delInc = (i) => setForm((f) => ({ ...f, includes: f.includes.filter((_, idx) => idx !== i) }));

  const save = async (e) => {
    e.preventDefault();
    setError(''); setSaving(true);
    try {
      const fd = new FormData();
      ['name', 'type', 'highlight', 'rate_display', 'sort_order'].forEach((k) => fd.append(k, form[k] ?? ''));
      fd.append('is_active', form.is_active ? 1 : 0);
      form.includes.filter((x) => x.trim()).forEach((x, i) => fd.append(`includes[${i}]`, x));
      if (imageFile) fd.append('image', imageFile);

      if (form.id) {
        fd.append('_method', 'PUT');
        await apiFetch(`/admin/rentals/${form.id}`, { method: 'POST', body: fd });
      } else {
        await apiFetch('/admin/rentals', { method: 'POST', body: fd });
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
      await apiFetch(`/admin/rentals/${r.id}`, { method: 'DELETE' });
      await load();
    } catch (err) { setError(err.message); }
  };

  /* ---------- الفورم ---------- */
  if (form) {
    return (
      <form onSubmit={save} className="space-y-4">
        <h2 className="text-xl font-extrabold font-heading">{form.id ? 'تعديل جهاز إيجار' : 'إضافة جهاز للإيجار'}</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="اسم الجهاز"><input className={inputCls} value={form.name} onChange={(e) => set('name', e.target.value)} required /></Field>
          <Field label="النوع"><input className={inputCls} value={form.type} onChange={(e) => set('type', e.target.value)} /></Field>
          <Field label="ميزة مختصرة"><input className={inputCls} value={form.highlight} onChange={(e) => set('highlight', e.target.value)} /></Field>
          <Field label="نص سعر الإيجار"><input className={inputCls} value={form.rate_display} onChange={(e) => set('rate_display', e.target.value)} /></Field>
          <Field label="الترتيب"><input type="number" className={inputCls} value={form.sort_order} onChange={(e) => set('sort_order', e.target.value)} /></Field>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">الإيجار يشمل</span>
            <button type="button" onClick={addInc} className="text-sm text-survey-orange font-bold">+ إضافة بند</button>
          </div>
          {form.includes.map((x, i) => (
            <div key={i} className="flex gap-2">
              <input className={inputCls} placeholder="مثال: حامل ثلاثي" value={x} onChange={(e) => setInc(i, e.target.value)} />
              <button type="button" onClick={() => delInc(i)} className="px-3 text-red-600 font-bold">×</button>
            </div>
          ))}
        </div>

        <Field label="الصورة (jpg / png / webp، حد أقصى 3 ميجا)">
          <label className="inline-flex items-center gap-3 cursor-pointer">
            <span className="bg-navy-900 text-white rounded-lg px-4 py-2 text-sm font-bold">اختر صورة</span>
            <span className="text-sm text-slate-600" dir="ltr">{imageFile ? imageFile.name : 'لم يتم اختيار صورة'}</span>
            <input type="file" className="hidden" accept="image/jpeg,image/png,image/webp" onChange={(e) => setImageFile(e.target.files[0] || null)} />
          </label>
        </Field>
        {form.id && form.image_url && !imageFile && <img src={form.image_url} alt="" className="h-24 rounded-lg border" />}

        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.is_active} onChange={(e) => set('is_active', e.target.checked)} /> ظاهر في الموقع
        </label>

        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button disabled={saving} className="bg-survey-orange text-white font-bold rounded-lg px-5 py-2 disabled:opacity-60">{saving ? 'جاري الحفظ...' : 'حفظ'}</button>
          <button type="button" onClick={() => setForm(null)} className="border border-slate-300 rounded-lg px-5 py-2">إلغاء</button>
        </div>
      </form>
    );
  }

  /* ---------- القائمة ---------- */
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold font-heading">أجهزة الإيجار</h2>
        <button onClick={openNew} className="bg-survey-orange text-white font-bold rounded-lg px-4 py-2">+ جهاز جديد</button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm">
          <thead className="text-slate-500 border-b">
            <tr><th className="py-2">الصورة</th><th>الجهاز</th><th>النوع</th><th>الحالة</th><th /></tr>
          </thead>
          <tbody>
            {rentals.map((r) => (
              <tr key={r.id} className="border-b">
                <td className="py-2">{r.image_url && <img src={r.image_url} alt="" className="h-12 w-12 object-contain" />}</td>
                <td className="font-semibold">{r.name}</td>
                <td>{r.type}</td>
                <td>{r.is_active ? 'ظاهر' : 'مخفي'}</td>
                <td className="whitespace-nowrap">
                  <button onClick={() => openEdit(r)} className="text-navy-900 font-bold ml-3">تعديل</button>
                  <button onClick={() => remove(r)} className="text-red-600 font-bold">حذف</button>
                </td>
              </tr>
            ))}
            {rentals.length === 0 && <tr><td colSpan={5} className="py-6 text-center text-slate-500">لا توجد أجهزة للإيجار بعد</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}