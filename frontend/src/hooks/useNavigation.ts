import { useCallback, useEffect, useState } from "react";
import { DEFAULT_PAGE_PATH, normalizePagePath } from "@/navigation/pageRegistry";

function readPathFromHash(): string {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash) return DEFAULT_PAGE_PATH;
  return normalizePagePath(hash);
}

export function useNavigation() {
  const [path, setPath] = useState(readPathFromHash);

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = DEFAULT_PAGE_PATH;
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => setPath(readPathFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    const normalized = normalizePagePath(nextPath);
    if (normalized === readPathFromHash()) return;
    window.location.hash = normalized;
  }, []);

  return { path, navigate };
}
