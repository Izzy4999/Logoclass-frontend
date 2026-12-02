import { useEffect } from "react";

import { COMMAND_SHORTCUT_KEY } from "@/lib/navigation";
import { useUiStore } from "@/stores/uiStore";

/** ⌘K / Ctrl+K opens the jump-to palette from anywhere in the app. */
export const useCommandShortcut = (): void => {
  const setCommandOpen = useUiStore((s) => s.setCommandOpen);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === COMMAND_SHORTCUT_KEY) {
        event.preventDefault();
        setCommandOpen(!useUiStore.getState().commandOpen);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setCommandOpen]);
};
