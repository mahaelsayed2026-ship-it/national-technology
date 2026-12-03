import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

export function useHeroSlides() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/slides`, { headers: { Accept: 'application/json' } })
      .then((r) => {
        if (!r.ok) throw new Error('bad response');
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        const rows = Array.isArray(data) ? data : data?.data ?? [];
        setSlides(
          rows
            .filter((r) => r.image_url)
            .map((r) => ({ id: r.id, imageUrl: r.image_url, alt: r.alt ?? '' }))
        );
      })
      .catch(() => { /* لو فشل الاتصال يرجع للصور الثابتة */ })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { slides, loading };
}