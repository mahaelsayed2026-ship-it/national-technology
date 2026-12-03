import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

// يحوّل شكل الـAPI لنفس الشكل اللي الصفحات متعودة عليه
function normalize(p) {
  const cat = p.category && typeof p.category === 'object' ? p.category : null;
  const imageUrl = p.image_url ?? p.imageUrl ?? '';
  const gallery = Array.isArray(p.gallery) && p.gallery.length > 0 ? p.gallery : imageUrl ? [imageUrl] : [];

  return {
    id: p.id,
    name: p.name,
    brand: p.brand,
    category: cat?.key ?? p.category_key ?? p.category ?? '',
    categoryLabel: cat?.name ?? p.category_label ?? p.categoryLabel ?? '',
    arabicType: p.arabic_type ?? p.arabicType ?? '',
    shortDescription: p.short_description ?? p.shortDescription ?? '',
    fullDescription: p.full_description ?? p.fullDescription ?? '',
    accuracyHighlight: p.accuracy_highlight ?? p.accuracyHighlight ?? '',
    rangeHighlight: p.range_highlight ?? p.rangeHighlight ?? '',
    priceDisplay: p.price_display ?? p.priceDisplay ?? '',
    price: p.price ?? null,
    oldPrice: p.old_price ?? p.oldPrice ?? null,
    discountPercent: p.discount_percent ?? p.discountPercent ?? null,
    isOffer: Boolean(p.is_offer ?? p.isOffer),
    availabilityText: p.availability_text ?? p.availabilityText ?? '',
    imageUrl,
    gallery,
    featured: Boolean(p.is_featured ?? p.featured),
    specs: Array.isArray(p.specs) ? p.specs : [],
  };
}

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/products`, { headers: { Accept: 'application/json' } })
      .then((r) => {
        if (!r.ok) throw new Error('bad response');
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        const rows = Array.isArray(data) ? data : data?.data ?? [];
        setProducts(rows.map(normalize));
      })
      .catch(() => { if (!cancelled) setError(true); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { products, loading, error };
}