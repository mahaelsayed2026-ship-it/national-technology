import { useEffect, useState } from 'react';
import { apiFetch } from './api';

const EMPTY = {
  id: null, category_id: '', brand: '', name: '', arabic_type: '',
  short_description: '', full_description: '', accuracy_highlight: '',
  range_highlight: '', price_display: '', availability_text: '',
  price: '', old_price: '', is_offer: false,
  sort_order: 0, is_active: true, is_featured: false, specs: [], images: [],
};

const list = (r) => (Array.isArray(r) ? r : r?.data ?? []);

const fmt = (n) => Number(n).toLocaleString('en-US');

function Field({ label, hint, children }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      {children}
      {hint && <span className="block text-xs text-slate-500">{hint}</span>}
    </label>
  );
}
const inputCls = 'w-full border border-slate-300 rounded-lg px-3 py-2 bg-white';

export default function ProductsAdmin() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(null); // null = القائمة، object = الفورم
  const [filter, setFilter] = useState('all'); // فلتر القسم في القائمة
  const [imageFile, setImageFile] = useState(null);
  const [removeMainImage, setRemoveMainImage] = useState(false);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [removeIds, setRemoveIds] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const [p, c] = await Promise.all([apiFetch('/admin/products'), apiFetch('/admin/categories')]);
    setProducts(list(p));
    setCategories(list(c));
  };
  useEffect(() => { load().catch((e) => setError(e.message)); }, []);

  const resetFiles = () => {
    setImageFile(null);
    setRemoveMainImage(false);
    setGalleryFiles([]);
    setRemoveIds([]);
    setError('');
  };

  const openNew = () => {
    resetFiles();
    setForm({ ...EMPTY, category_id: categories[0]?.id ?? '' });
  };
  const openEdit = (p) => {
    resetFiles();
    setForm({
      ...EMPTY, ...p,
      category_id: p.category_id ?? '',
      price: p.price ?? '',
      old_price: p.old_price ?? '',
      specs: Array.isArray(p.specs) ? p.specs : [],
      images: Array.isArray(p.images) ? p.images : [],
    });
  };
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const setSpec = (i, k, v) =>
    setForm((f) => ({ ...f, specs: f.specs.map((s, idx) => (idx === i ? { ...s, [k]: v } : s)) }));
  const addSpec = () => setForm((f) => ({ ...f, specs: [...f.specs, { label: '', value: '' }] }));
  const delSpec = (i) => setForm((f) => ({ ...f, specs: f.specs.filter((_, idx) => idx !== i) }));

  const toggleRemove = (id) =>
    setRemoveIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  const pickMainImage = (file) => {
    setImageFile(file);
    if (file) setRemoveMainImage(false);
  };

  const save = async (e) => {
    e.preventDefault();
    setError(''); setSaving(true);
    try {
      const fd = new FormData();
      ['category_id', 'brand', 'name', 'arabic_type', 'short_description', 'full_description',
        'accuracy_highlight', 'range_highlight', 'price_display', 'availability_text',
        'price', 'old_price', 'sort_order']
        .forEach((k) => fd.append(k, form[k] ?? ''));
      fd.append('is_active', form.is_active ? 1 : 0);
      fd.append('is_featured', form.is_featured ? 1 : 0);
      fd.append('is_offer', form.is_offer ? 1 : 0);
      form.specs
        .filter((s) => s.label.trim() && s.value.trim())
        .forEach((s, i) => {
          fd.append(`specs[${i}][label]`, s.label);
          fd.append(`specs[${i}][value]`, s.value);
        });
      if (imageFile) fd.append('image', imageFile);
      if (removeMainImage && !imageFile) fd.append('remove_image', 1);
      galleryFiles.forEach((f) => fd.append('gallery[]', f));
      removeIds.forEach((id) => fd.append('remove_gallery_ids[]', id));

      if (form.id) {
        fd.append('_method', 'PUT');
        await apiFetch(`/admin/products/${form.id}`, { method: 'POST', body: fd });
      } else {
        await apiFetch('/admin/products', { method: 'POST', body: fd });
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

  const remove = async (p) => {
    if (!window.confirm(`تحذف "${p.name}"؟`)) return;
    try {
      await apiFetch(`/admin/products/${p.id}`, { method: 'DELETE' });
      await load();
    } catch (err) { setError(err.message); }
  };

  /* ---------- الفورم ---------- */
  if (form) {
    const priceNum = Number(form.price);
    const oldNum = Number(form.old_price);
    const discount =
      priceNum > 0 && oldNum > priceNum ? Math.round((1 - priceNum / oldNum) * 100) : null;

    return (
      <form onSubmit={save} className="space-y-4">
        <h2 className="text-xl font-extrabold font-heading">{form.id ? 'تعديل منتج' : 'إضافة منتج'}</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="القسم">
            <select className={inputCls} value={form.category_id} onChange={(e) => set('category_id', e.target.value)} required>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="الماركة"><input className={inputCls} value={form.brand} onChange={(e) => set('brand', e.target.value)} required /></Field>
          <Field label="اسم المنتج"><input className={inputCls} value={form.name} onChange={(e) => set('name', e.target.value)} required /></Field>
          <Field label="النوع بالعربي"><input className={inputCls} value={form.arabic_type} onChange={(e) => set('arabic_type', e.target.value)} /></Field>
          <Field label="الدقة"><input className={inputCls} value={form.accuracy_highlight} onChange={(e) => set('accuracy_highlight', e.target.value)} /></Field>
          <Field label="المدى"><input className={inputCls} value={form.range_highlight} onChange={(e) => set('range_highlight', e.target.value)} /></Field>
          <Field label="نص التوافر"><input className={inputCls} value={form.availability_text} onChange={(e) => set('availability_text', e.target.value)} /></Field>
          <Field label="الترتيب"><input type="number" className={inputCls} value={form.sort_order} onChange={(e) => set('sort_order', e.target.value)} /></Field>
        </div>

        {/* التسعير */}
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-4">
          <h3 className="text-sm font-extrabold text-slate-800">السعر والعرض (اختياري)</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="السعر (جنيه)" hint="سيبه فاضي لو عايز يظهر «السعر عند الطلب».">
              <input type="number" min="0" step="any" className={inputCls} value={form.price} onChange={(e) => set('price', e.target.value)} />
            </Field>
            <Field label="السعر قبل الخصم (جنيه)" hint="لو كتبته (وأكبر من السعر) يظهر الخصم.">
              <input type="number" min="0" step="any" className={inputCls} value={form.old_price} onChange={(e) => set('old_price', e.target.value)} />
            </Field>
          </div>
          {discount !== null && (
            <p className="text-sm font-bold text-green-700">نسبة الخصم المحسوبة: {discount}% (توفير {fmt(oldNum - priceNum)} جنيه)</p>
          )}
          <Field label="نص السعر البديل" hint="يظهر لو مفيش سعر. لو سبته فاضي هيظهر «السعر عند الطلب».">
            <input className={inputCls} value={form.price_display} onChange={(e) => set('price_display', e.target.value)} />
          </Field>
          <label className="flex items-center gap-2 text-sm font-semibold">
            <input type="checkbox" checked={form.is_offer} onChange={(e) => set('is_offer', e.target.checked)} />
            عرض خاص (تظهر شارة «عرض خاص» على الجهاز)
          </label>
        </div>

        <Field label="وصف قصير"><textarea rows={2} className={inputCls} value={form.short_description} onChange={(e) => set('short_description', e.target.value)} /></Field>
        <Field label="وصف كامل"><textarea rows={4} className={inputCls} value={form.full_description} onChange={(e) => set('full_description', e.target.value)} /></Field>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">المواصفات</span>
            <button type="button" onClick={addSpec} className="text-sm text-survey-orange font-bold">+ إضافة مواصفة</button>
          </div>
          {form.specs.map((s, i) => (
            <div key={i} className="flex gap-2">
              <input className={inputCls} placeholder="الاسم (مثلاً التكبير)" value={s.label} onChange={(e) => setSpec(i, 'label', e.target.value)} />
              <input className={inputCls} placeholder="القيمة (مثلاً 32 ضعف)" value={s.value} onChange={(e) => setSpec(i, 'value', e.target.value)} />
              <button type="button" onClick={() => delSpec(i)} className="px-3 text-red-600 font-bold">×</button>
            </div>
          ))}
        </div>

        {/* الصور */}
        <Field label="الصورة الأساسية (jpg / png / webp، حد أقصى 3 ميجا، اختيارية)">
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => pickMainImage(e.target.files[0] || null)} />
        </Field>
        {form.id && form.image_url && !imageFile && (
          <div className="space-y-2">
            <div className="relative inline-block">
              <img
                src={form.image_url}
                alt=""
                className={`h-24 rounded-lg border ${removeMainImage ? 'opacity-30' : ''}`}
              />
              <button
                type="button"
                onClick={() => setRemoveMainImage((v) => !v)}
                aria-label={removeMainImage ? 'تراجع عن حذف الصورة' : 'حذف الصورة الأساسية'}
                className="absolute -top-2 -left-2 h-6 w-6 rounded-full bg-red-600 text-white text-sm font-bold leading-none"
              >
                {removeMainImage ? '↺' : '×'}
              </button>
            </div>
            <p className={`text-xs ${removeMainImage ? 'text-red-600 font-bold' : 'text-slate-500'}`}>
              {removeMainImage
                ? 'هتتحذف الصورة الأساسية لما تضغط حفظ (اضغط ↺ للتراجع).'
                : 'اضغط × لحذف الصورة الأساسية.'}
            </p>
          </div>
        )}

        <Field label="صور إضافية (حتى 8 صور، كل صورة حد أقصى 3 ميجا)">
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setGalleryFiles(Array.from(e.target.files || []))}
          />
        </Field>
        {galleryFiles.length > 0 && (
          <p className="text-xs text-slate-600">
            هتتضاف {galleryFiles.length} صورة: {galleryFiles.map((f) => f.name).join('، ')}
          </p>
        )}
        {form.images.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs text-slate-500">الصور الحالية (اضغط × لحذف صورة):</span>
            <div className="flex flex-wrap gap-3">
              {form.images.map((img) => {
                const marked = removeIds.includes(img.id);
                return (
                  <div key={img.id} className="relative">
                    <img
                      src={img.url}
                      alt=""
                      className={`h-20 w-20 object-contain rounded-lg border bg-white ${marked ? 'opacity-30' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => toggleRemove(img.id)}
                      aria-label={marked ? 'تراجع عن الحذف' : 'حذف الصورة'}
                      className="absolute -top-2 -left-2 h-6 w-6 rounded-full bg-red-600 text-white text-sm font-bold leading-none"
                    >
                      {marked ? '↺' : '×'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex gap-6">
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={(e) => set('is_active', e.target.checked)} /> ظاهر في الموقع</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_featured} onChange={(e) => set('is_featured', e.target.checked)} /> مميز (الرئيسية)</label>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2">
          <button disabled={saving} className="bg-survey-orange text-white font-bold rounded-lg px-5 py-2 disabled:opacity-60">{saving ? 'جاري الحفظ...' : 'حفظ'}</button>
          <button type="button" onClick={() => setForm(null)} className="border border-slate-300 rounded-lg px-5 py-2">إلغاء</button>
        </div>
      </form>
    );
  }

  /* ---------- القائمة ---------- */
  const visible =
    filter === 'all' ? products : products.filter((p) => String(p.category_id) === String(filter));
  const countOf = (id) => products.filter((p) => String(p.category_id) === String(id)).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold font-heading">المنتجات</h2>
        <button onClick={openNew} className="bg-survey-orange text-white font-bold rounded-lg px-4 py-2">+ منتج جديد</button>
      </div>

      {/* فلتر الأقسام */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`px-4 py-1.5 rounded-full border text-sm font-bold ${
            filter === 'all' ? 'bg-navy-900 text-white border-navy-900' : 'bg-white text-slate-600 border-slate-200 hover:border-navy-900'
          }`}
        >
          الكل ({products.length})
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setFilter(String(c.id))}
            className={`px-4 py-1.5 rounded-full border text-sm font-bold ${
              String(filter) === String(c.id)
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-slate-600 border-slate-200 hover:border-navy-900'
            }`}
          >
            {c.name} ({countOf(c.id)})
          </button>
        ))}
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm">
          <thead className="text-slate-500 border-b">
            <tr><th className="py-2">الصورة</th><th>المنتج</th><th>القسم</th><th>الماركة</th><th>السعر</th><th>الحالة</th><th /></tr>
          </thead>
          <tbody>
            {visible.map((p) => (
              <tr key={p.id} className="border-b">
                <td className="py-2">
                  {p.image_url
                    ? <img src={p.image_url} alt="" className="h-12 w-12 object-contain" />
                    : <div className="h-12 w-12 rounded bg-slate-100" />}
                </td>
                <td className="font-semibold">{p.name}{p.is_offer ? <span className="mr-2 text-xs font-bold text-survey-orange">عرض خاص</span> : null}</td>
                <td>
                  <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-navy-900">
                    {p.category?.name ?? '—'}
                  </span>
                </td>
                <td>{p.brand}</td>
                <td>{p.price ? `${fmt(p.price)} جنيه` : <span className="text-slate-400">عند الطلب</span>}</td>
                <td>{p.is_active ? 'ظاهر' : 'مخفي'}</td>
                <td className="whitespace-nowrap">
                  <button onClick={() => openEdit(p)} className="text-navy-900 font-bold ml-3">تعديل</button>
                  <button onClick={() => remove(p)} className="text-red-600 font-bold">حذف</button>
                </td>
              </tr>
            ))}
            {visible.length === 0 && <tr><td colSpan={7} className="py-6 text-center text-slate-500">لا توجد منتجات</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}