import { useState, type KeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useNavGroups } from "@/hooks/useNavGroups";
import { useUiStore } from "@/stores/uiStore";
import type { ResolvedNavItem } from "@/types/navigation";

interface PaletteResult extends ResolvedNavItem {
  group: string;
}

/** Jump-to search over every page the user can reach, with arrow-key selection. */
export const useCommandPalette = () => {
  const groups = useNavGroups();
  const navigate = useNavigate();
  const setCommandOpen = useUiStore((s) => s.setCommandOpen);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const needle = query.trim().toLowerCase();
  const results: PaletteResult[] = groups
    .flatMap((group) => group.items.map((item) => ({ ...item, group: group.title })))
    .filter((item) => !needle || item.label.toLowerCase().includes(needle) || item.group.toLowerCase().includes(needle));

  const updateQuery = (value: string): void => {
    setQuery(value);
    setActiveIndex(0);
  };

  const go = (path: string): void => {
    setCommandOpen(false);
    updateQuery("");
    navigate(path);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (!results.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((index) => (index + step + results.length) % results.length);
    }
    if (event.key === "Enter") {
      event.preventDefault();
      go(results[activeIndex].path);
    }
  };

  return { query, updateQuery, results, activeIndex, setActiveIndex, go, onKeyDown };
};
