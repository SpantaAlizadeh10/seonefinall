"use client";

import { useEffect, useState } from "react";
import { ApiClientError } from "@/lib/api/client";

export function useApiData<T>(
  fetcher: () => Promise<T>,
  fallback: T
) {
  const [data, setData] = useState<T>(fallback);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<"api" | "mock">("mock");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await fetcher();
        if (!cancelled) {
          setData(result);
          setSource("api");
        }
      } catch (err) {
        if (!cancelled) {
          setData(fallback);
          setSource("mock");
          if (err instanceof ApiClientError && err.status === 401) {
            setError("لطفاً دوباره وارد شوید");
          } else if (err instanceof ApiClientError && err.status === 0) {
            setError("API در دسترس نیست — داده mock نمایش داده می‌شود");
          } else {
            setError(err instanceof Error ? err.message : "خطا در دریافت داده");
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { data, loading, error, source, refetch: () => {} };
}
