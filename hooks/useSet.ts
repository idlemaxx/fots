"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "idm-world-set";

export const useSet = (known: string[]) => {
  const [chosen, setChosen] = useState<string[]>([]);

  useEffect(() => {
    try {
      const kept = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(kept)) setChosen(kept.filter((name) => known.includes(name)));
    } catch {
      setChosen([]);
    }
  }, [known]);

  const keep = useCallback((names: string[]) => {
    setChosen(names);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(names));
    } catch {
      return;
    }
  }, []);

  const toggle = useCallback(
    (name: string) => keep(chosen.includes(name) ? chosen.filter((each) => each !== name) : [...chosen, name]),
    [chosen, keep]
  );

  return { chosen, toggle, keep };
};
