"use client";

import { useEffect, useState } from "react";
import { cm2Fetch, CM2_BASE } from "../../lib/cm2client";

export type WhoAmI = {
  id: number | string;
  name: string;
  email: string;
  role: string;
};

export function useWhoAmI() {
  const [data, setData] = useState<WhoAmI | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await cm2Fetch<WhoAmI>("/user/whoami");
        if (!cancelled) {
          setData(res);
        }
      } catch (e: any) {
        if (!cancelled) {
          window.location.href = CM2_BASE;
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}
