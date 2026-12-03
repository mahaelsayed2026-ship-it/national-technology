import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function normalize(r) {
  return {
    id: r.id,
    name: r.name,
    category: r.category ?? 'survey',
    serviceType: r.service_type ?? '',
    description: r.description ?? '',
    serviceDate: r.service_date ?? '',
    imageUrls: Array.isArray(r.image_urls) ? r.image_urls : [],
  };
}

export function useMaintenanceRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/maintenance`, { headers: { Accept: 'application/json' } })
      .then((r) => {
        if (!r.ok) throw new Error('bad response');
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        const rows = Array.isArray(data) ? data : data?.data ?? [];
        setRecords(rows.map(normalize));
      })
      .catch(() => { if (!cancelled) setError(true); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { records, loading, error };
}