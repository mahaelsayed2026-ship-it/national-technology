import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

// يحوّل نص المحتوى لفقرات وعناوين: سطر فاضي = فقرة جديدة، و"## " = عنوان فرعي
export function parseContent(text) {
  const blocks = [];
  for (const raw of String(text || '').split(/\n\s*\n/)) {
    const b = raw.trim();
    if (!b) continue;
    if (b.startsWith('## ')) {
      const [first, ...rest] = b.split('\n');
      blocks.push({ type: 'h', text: first.slice(3).trim() });
      const tail = rest.join('\n').trim();
      if (tail) blocks.push({ type: 'p', text: tail });
    } else {
      blocks.push({ type: 'p', text: b });
    }
  }
  return blocks;
}

function normalize(a) {
  const words = String(a.content || '').trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 180));
  return {
    id: a.id,
    slug: a.slug,
    title: a.title,
    category: a.category ?? '',
    excerpt: a.excerpt ?? '',
    content: a.content ?? '',
    author: a.author ?? '',
    imageUrl: a.image_url ?? a.imageUrl ?? '',
    publishDate: a.published_at
      ? new Date(a.published_at).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })
      : '',
    readTime: `${minutes} دقيقة قراءة`,
  };
}

export function useArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_URL}/articles`, { headers: { Accept: 'application/json' } })
      .then((r) => {
        if (!r.ok) throw new Error('bad response');
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        const rows = Array.isArray(data) ? data : data?.data ?? [];
        setArticles(rows.map(normalize));
      })
      .catch(() => { if (!cancelled) setError(true); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { articles, loading, error };
}