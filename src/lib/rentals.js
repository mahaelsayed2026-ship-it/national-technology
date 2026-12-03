import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function normalize(r) {
  return {
    id: r.id,
    name: r.name,
    type: r.type ?? '',
    highlight: r.highlight ?? '',
    includes: Array.isArray(r.includes) ? r.includes : [],
    rateDisplay: r.rate_display ?? r.rateDisplay ?? '',
    imageUrl: r.image_url ?? r.imageUrl ?? '',
  };
}

export function useRentals() {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/rentals`, { headers: { Accept: 'application/json' } })
      .then((r) => {
        if (!r.ok) throw new Error('bad response');
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        const rows = Array.isArray(data) ? data : data?.data ?? [];
        setRentals(rows.map(normalize));
      })
      .catch(() => { if (!cancelled) setError(true); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { rentals, loading, error };
}