import { useEffect, useState } from 'react';
import { apiFetch } from './api';

const EMPTY = {
  id: null, title: '', category: '', author: '', excerpt: '',
  content: '', is_published: true,
};

const list = (r) => (Array.isArray(r) ? r : r?.data ?? []);
const inputCls = 'w-full border border-slate-300 rounded-lg px-3 py-2 bg-white';
const SUGGESTED = ['أجهزة مساحية', 'معايرة وصيانة', 'مساحة طرق وكميات', 'اختبارات التربة'];

function Field({ label, children }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}

export default function ArticlesAdmin() {
  const [articles, setArticles] = useState([]);
  const [form, setForm] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => setArticles(list(await apiFetch('/admin/articles')));
  useEffect(() => { load().catch((e) => setError(e.message)); }, []);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const openNew = () => { setImageFile(null); setError(''); setForm({ ...EMPTY }); };
  const openEdit = (a) => { setImageFile(null); setError(''); setForm({ ...EMPTY, ...a }); };

  const save = async (e) => {
    e.preventDefault();
    setError(''); setSaving(true);
    try {
      const fd = new FormData();
      ['title', 'category', 'author', 'excerpt', 'content'].forEach((k) => fd.append(k, form[k] ?? ''));
      fd.append('is_published', form.is_published ? 1 : 0);
      if (imageFile) fd.append('image', imageFile);

      if (form.id) {
        fd.append('_method', 'PUT');
        await apiFetch(`/admin/articles/${form.id}`, { method: 'POST', body: fd });
      } else {
        await apiFetch('/admin/articles', { method: 'POST', body: fd });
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

  const remove = async (a) => {
    if (!window.confirm(`تحذف مقال "${a.title}"؟`)) return;
    try {
      await apiFetch(`/admin/articles/${a.id}`, { method: 'DELETE' });
      await load();
    } catch (err) { setError(err.message); }
  };

  /* ---------- الفورم ---------- */
  if (form) {
    return (
      <form onSubmit={save} className="space-y-4">
        <h2 className="text-xl font-extrabold font-heading">{form.id ? 'تعديل مقال' : 'مقال جديد'}</h2>

        <Field label="العنوان"><input className={inputCls} value={form.title} onChange={(e) => set('title', e.target.value)} required /></Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="القسم (اختر أو اكتب قسم جديد)">
            <input className={inputCls} list="article-cats" value={form.category} onChange={(e) => set('category', e.target.value)} />
            <datalist id="article-cats">{SUGGESTED.map((c) => <option key={c} value={c} />)}</datalist>
          </Field>
          <Field label="الكاتب"><input className={inputCls} value={form.author} onChange={(e) => set('author', e.target.value)} /></Field>
        </div>

        <Field label="مقتطف قصير (يظهر في القايمة)">
          <textarea rows={2} className={inputCls} value={form.excerpt} onChange={(e) => set('excerpt', e.target.value)} />
        </Field>

        <Field label="نص المقال">
          <textarea rows={14} className={inputCls} value={form.content} onChange={(e) => set('content', e.target.value)} required />
        </Field>
        <p className="text-xs text-slate-500 -mt-2">
          اترك سطراً فاضياً بين كل فقرة والتانية. ولعمل عنوان فرعي ابدأ السطر بـ <span dir="ltr" className="font-mono">## </span> وبعده العنوان.
        </p>

        <Field label="الصورة (jpg / png / webp، حد أقصى 3 ميجا)">
          <label className="inline-flex items-center gap-3 cursor-pointer">
            <span className="bg-navy-900 text-white rounded-lg px-4 py-2 text-sm font-bold">اختر صورة</span>
            <span className="text-sm text-slate-600" dir="ltr">{imageFile ? imageFile.name : 'لم يتم اختيار صورة'}</span>
            <input type="file" className="hidden" accept="image/jpeg,image/png,image/webp" onChange={(e) => setImageFile(e.target.files[0] || null)} />
          </label>
        </Field>
        {form.id && form.image_url && !imageFile && <img src={form.image_url} alt="" className="h-24 rounded-lg border" />}

        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.is_published} onChange={(e) => set('is_published', e.target.checked)} /> منشور (لو شلته يتحفظ كمسودة)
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
        <h2 className="text-xl font-extrabold font-heading">المقالات</h2>
        <button onClick={openNew} className="bg-survey-orange text-white font-bold rounded-lg px-4 py-2">+ مقال جديد</button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm">
          <thead className="text-slate-500 border-b">
            <tr><th className="py-2">الصورة</th><th>العنوان</th><th>القسم</th><th>الحالة</th><th /></tr>
          </thead>
          <tbody>
            {articles.map((a) => (
              <tr key={a.id} className="border-b">
                <td className="py-2">{a.image_url && <img src={a.image_url} alt="" className="h-12 w-16 object-cover rounded" />}</td>
                <td className="font-semibold">{a.title}</td>
                <td>{a.category}</td>
                <td>{a.is_published ? 'منشور' : 'مسودة'}</td>
                <td className="whitespace-nowrap">
                  <button onClick={() => openEdit(a)} className="text-navy-900 font-bold ml-3">تعديل</button>
                  <button onClick={() => remove(a)} className="text-red-600 font-bold">حذف</button>
                </td>
              </tr>
            ))}
            {articles.length === 0 && <tr><td colSpan={5} className="py-6 text-center text-slate-500">لا توجد مقالات بعد</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}