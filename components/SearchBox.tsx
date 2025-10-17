import React, { useEffect, useMemo, useState } from 'react';
import MiniSearch from 'minisearch';

type Doc = { id: string; title: string; excerpt: string; tags: string[] };

export default function SearchBox() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Doc[]>([]);
  const [index, setIndex] = useState<any>(null);

  useEffect(() => {
    fetch('/search-index.json')
      .then(r => r.json())
      .then(docs => {
        const mini = new MiniSearch({
          fields: ['title', 'excerpt', 'tags'], storeFields: ['id', 'title', 'excerpt']
        });
        mini.addAll(docs);
        setIndex(mini);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!index) return;
    if (!query.trim()) { setResults([]); return; }
    const r = index.search(query, { fuzzy: 0.2, prefix: true }) as any[];
    setResults(r.map(it => it as any));
  }, [query, index]);

  return (
    <div className="relative">
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search posts..."
        className="w-full px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
      />
      {Boolean(results.length) && (
        <div className="absolute z-50 mt-2 w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl shadow-xl">
          <ul>
            {results.slice(0,7).map((r: any) => (
              <li key={r.id}>
                <a href={`/posts/${r.id}`} className="block px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800">
                  <div className="font-medium">{r.title}</div>
                  <div className="text-xs text-neutral-500 line-clamp-2">{r.excerpt}</div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
