"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function useRouteLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);

    let active = true;
    const start = Date.now();
    const cap = setTimeout(() => active && setLoading(false), 8000);

    const finish = () => {
      if (!active) return;
      clearTimeout(cap);
      setTimeout(
        () => active && setLoading(false),
        Math.max(0, 600 - Date.now() + start),
      );
    };

    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        (document.fonts?.ready ?? Promise.resolve()).then(finish),
      ),
    );

    return () => {
      active = false;
      clearTimeout(cap);
    };
  }, [pathname]);

  return loading;
}
