import { useEffect, useRef, useState } from "react";

interface PagefindResult {
  data: () => Promise<{
    url: string;
    meta: { title?: string };
    excerpt: string;
  }>;
}

interface PagefindApi {
  search: (query: string) => Promise<{ results: PagefindResult[] }>;
}

interface Hit {
  url: string;
  title: string;
  excerpt: string;
}

export default function BlogSearch() {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Hit[] | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const pagefindRef = useRef<PagefindApi | null>(null);

  useEffect(() => {
    // O índice do Pagefind só existe depois do build (`pagefind --site dist`,
    // rodado no script `postbuild`). Em `astro dev` a busca fica indisponível.
    // `new Function` esconde o import() da análise estática do Rollup, que
    // do contrário tenta (e falha) resolver o módulo em build-time — ele só
    // existe depois do postbuild, servido como asset estático em produção.
    const importPagefind = new Function('return import("/pagefind/pagefind.js")');
    importPagefind()
      .then((mod: unknown) => {
        pagefindRef.current = mod as unknown as PagefindApi;
      })
      .catch(() => setUnavailable(true));
  }, []);

  useEffect(() => {
    if (!pagefindRef.current || query.trim().length < 2) {
      setHits(null);
      return;
    }

    let cancelled = false;

    pagefindRef.current.search(query).then(async (result) => {
      const top = await Promise.all(result.results.slice(0, 6).map((r) => r.data()));
      if (!cancelled) {
        setHits(top.map((r) => ({ url: r.url, title: r.meta.title ?? r.url, excerpt: r.excerpt })));
      }
    });

    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <div className="relative mx-auto max-w-xl">
      <label htmlFor="blog-search" className="sr-only">
        Buscar no conteúdo jurídico
      </label>
      <input
        id="blog-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={unavailable ? "Busca disponível no site publicado" : "Buscar por assunto..."}
        disabled={unavailable}
        className="w-full rounded-full border border-ink-200 bg-white px-5 py-3 text-sm text-ink-800 placeholder:text-ink-400 focus:border-brand-500"
      />

      {hits && hits.length > 0 && (
        <ul className="absolute z-10 mt-2 w-full rounded-xl border border-ink-200 bg-white p-2 shadow-lg">
          {hits.map((hit) => (
            <li key={hit.url}>
              <a href={hit.url} className="block rounded-lg p-3 hover:bg-brand-50">
                <p className="text-sm font-medium text-ink-900">{hit.title}</p>
                <p
                  className="mt-1 text-xs text-ink-500"
                  dangerouslySetInnerHTML={{ __html: hit.excerpt }}
                />
              </a>
            </li>
          ))}
        </ul>
      )}

      {hits && hits.length === 0 && (
        <p className="absolute mt-2 w-full text-center text-sm text-ink-500">
          Nenhum resultado para "{query}".
        </p>
      )}
    </div>
  );
}
