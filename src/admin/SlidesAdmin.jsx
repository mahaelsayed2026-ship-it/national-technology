import { useEffect, useState } from 'react';
import { apiFetch } from './api';

const EMPTY = { id: null, alt: '', sort_order: 0, is_active: true, image_url: null };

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

export default function SlidesAdmin() {
  const [slides, setSlides] = useState([]);
  const [form, setForm] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => setSlides(list(await apiFetch('/admin/slides')));
  useEffect(() => { load().catch((e) => setError(e.message)); }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const openNew = () => { setImageFile(null); setError(''); setForm({ ...EMPTY }); };
  const openEdit = (s) => {
    setImageFile(null); setError('');
    setForm({ ...EMPTY, ...s, alt: s.alt ?? '' });
  };

  const save = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.id && !imageFile) { setError('اختر صورة أولاً'); return; }
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('alt', form.alt ?? '');
      fd.append('sort_order', form.sort_order ?? 0);
      fd.append('is_active', form.is_active ? 1 : 0);
      if (imageFile) fd.append('image', imageFile);

      if (form.id) {
        fd.append('_method', 'PUT');
        await apiFetch(`/admin/slides/${form.id}`, { method: 'POST', body: fd });
      } else {
        await apiFetch('/admin/slides', { method: 'POST', body: fd });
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

  const remove = async (s) => {
    if (!window.confirm('تحذف هذه الصورة من السلايدر؟')) return;
    try {
      await apiFetch(`/admin/slides/${s.id}`, { method: 'DELETE' });
      await load();
    } catch (err) { setError(err.message); }
  };

  /* ---------- الفورم ---------- */
  if (form) {
    return (
      <form onSubmit={save} className="space-y-4">
        <h2 className="text-xl font-extrabold font-heading">
          {form.id ? 'تعديل صورة السلايدر' : 'إضافة صورة للسلايدر'}
        </h2>

        <Field label="الصورة (jpg / png / webp، حد أقصى 3 ميجا، المقاس المناسب 1920 × 640)">
          <label className="inline-flex items-center gap-3 cursor-pointer">
            <span className="bg-navy-900 text-white rounded-lg px-4 py-2 text-sm font-bold">اختر صورة</span>
            <span className="text-sm text-slate-600" dir="ltr">{imageFile ? imageFile.name : 'لم يتم اختيار صورة'}</span>
            <input type="file" className="hidden" accept="image/jpeg,image/png,image/webp" onChange={(e) => setImageFile(e.target.files[0] || null)} />
          </label>
        </Field>
        {form.id && form.image_url && !imageFile && (
          <img src={form.image_url} alt="" className="h-28 rounded-lg border object-cover" />
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="وصف الصورة (اختياري)">
            <input className={inputCls} value={form.alt} onChange={(e) => set('alt', e.target.value)} />
          </Field>
          <Field label="الترتيب (الأصغر يظهر الأول)">
            <input type="number" className={inputCls} value={form.sort_order} onChange={(e) => set('sort_order', e.target.value)} />
          </Field>
        </div>

        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.is_active} onChange={(e) => set('is_active', e.target.checked)} /> ظاهرة في الموقع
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
        <h2 className="text-xl font-extrabold font-heading">صور السلايدر (الصفحة الرئيسية)</h2>
        <button onClick={openNew} className="bg-survey-orange text-white font-bold rounded-lg px-4 py-2">+ صورة جديدة</button>
      </div>
      <p className="text-sm text-slate-500">
        لو القائمة فاضية يعرض الموقع الصور الافتراضية. أول ما تضيف صورة هنا، تحل محلها كلها، فأضف كل الصور اللي عايزها (من 3 إلى 5 صور).
      </p>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm">
          <thead className="text-slate-500 border-b">
            <tr><th className="py-2">الصورة</th><th>الوصف</th><th>الترتيب</th><th>الحالة</th><th /></tr>
          </thead>
          <tbody>
            {slides.map((s) => (
              <tr key={s.id} className="border-b">
                <td className="py-2">
                  {s.image_url && <img src={s.image_url} alt="" className="h-14 w-28 object-cover rounded" />}
                </td>
                <td>{s.alt}</td>
                <td>{s.sort_order}</td>
                <td>{s.is_active ? 'ظاهرة' : 'مخفية'}</td>
                <td className="whitespace-nowrap">
                  <button onClick={() => openEdit(s)} className="text-navy-900 font-bold ml-3">تعديل</button>
                  <button onClick={() => remove(s)} className="text-red-600 font-bold">حذف</button>
                </td>
              </tr>
            ))}
            {slides.length === 0 && <tr><td colSpan={5} className="py-6 text-center text-slate-500">لا توجد صور مضافة، يعرض الموقع الصور الافتراضية</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}