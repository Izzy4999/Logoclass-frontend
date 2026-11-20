import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CornerDownLeft, Search } from "lucide-react";

import { useCommandPalette } from "@/hooks/useCommandPalette";
import { useCommandShortcut } from "@/hooks/useCommandShortcut";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/uiStore";

const LIFT_EASE = [0.16, 1, 0.3, 1] as const;
const RESULTS_ID = "command-results";

/** ⌘K: the palette lifts toward the viewer while the page dims and softens behind it. */
export const CommandPalette = () => {
  useCommandShortcut();
  const open = useUiStore((s) => s.commandOpen);
  const setOpen = useUiStore((s) => s.setCommandOpen);
  const reduceMotion = useReducedMotion();
  const { query, updateQuery, results, activeIndex, setActiveIndex, go, onKeyDown } = useCommandPalette();

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-50 bg-ink/45"
                initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                animate={{ opacity: 1, backdropFilter: "blur(3px)" }}
                exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                transition={{ duration: 0.22 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                className="fixed inset-x-3 top-[12vh] z-50 mx-auto max-w-xl overflow-hidden rounded-panel bg-popover text-popover-foreground shadow-lift"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.28, ease: LIFT_EASE }}
              >
                <Dialog.Title className="sr-only">Jump to a page</Dialog.Title>
                <div className="flex items-center gap-3 border-b border-border px-4">
                  <Search className="h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                  <input
                    autoFocus
                    value={query}
                    onChange={(event) => updateQuery(event.target.value)}
                    onKeyDown={onKeyDown}
                    placeholder="Jump to a page…"
                    role="combobox"
                    aria-expanded="true"
                    aria-controls={RESULTS_ID}
                    aria-activedescendant={results[activeIndex] ? `cmd-${results[activeIndex].path}` : undefined}
                    className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted-foreground"
                  />
                  <kbd className="rounded-md border border-border px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">Esc</kbd>
                </div>
                <ul id={RESULTS_ID} role="listbox" className="max-h-[min(60vh,400px)] overflow-y-auto p-2">
                  {results.length === 0 && (
                    <li className="px-3 py-8 text-center text-sm text-muted-foreground">No page called “{query}”. Try another word.</li>
                  )}
                  {results.map((item, index) => (
                    <li
                      key={item.path}
                      id={`cmd-${item.path}`}
                      role="option"
                      aria-selected={index === activeIndex}
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => go(item.path)}
                      className={cn(
                        "flex h-11 cursor-pointer items-center gap-3 rounded-lg px-3 text-sm",
                        index === activeIndex ? "bg-accent text-foreground" : "text-muted-foreground",
                      )}
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-medium text-foreground">{item.label}</span>
                      <span className="text-xs">{item.group}</span>
                      {index === activeIndex && <CornerDownLeft className="ml-auto h-3.5 w-3.5" aria-hidden="true" />}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
};
