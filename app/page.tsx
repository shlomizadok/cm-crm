"use client";

import { useWhoAmI } from "./hooks/useWhoAmI";

export default function HomePage() {
  const { data, loading, error } = useWhoAmI();

  return (
    <main className="min-h-screen p-4">
      <h1 className="mb-4 text-xl font-semibold">MiniCRM – whoami test</h1>

      {loading && <p>Loading…</p>}

      {error && <p className="text-sm text-red-600">Error: {error}</p>}

      {data && (
        <pre className="mt-4 rounded bg-slate-900 p-3 text-xs text-slate-50 overflow-auto">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}

      {!loading && !data && !error && (
        <p className="text-sm text-slate-600">
          No data yet. Are you logged in to the CM2 dashboard?
        </p>
      )}
    </main>
  );
}
