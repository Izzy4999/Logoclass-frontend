import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronsLeft, ChevronsRight, X } from "lucide-react";

import { BrandLockup } from "@/components/layout/BrandLockup";
import { SidebarAccount } from "@/components/layout/SidebarAccount";
import { SidebarNav } from "@/components/layout/SidebarNav";
import { cn } from "@/lib/utils";
import { useUiStore } from "@/stores/uiStore";

const DRAWER_EASE = [0.16, 1, 0.3, 1] as const;

const MobileNavDrawer = () => {
  const open = useUiStore((s) => s.mobileNavOpen);
  const setOpen = useUiStore((s) => s.setMobileNavOpen);
  const reduceMotion = useReducedMotion();
  const close = (): void => setOpen(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-40 bg-ink/50 lg:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            </Dialog.Overlay>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.aside
                className="guilloche fixed inset-y-0 left-0 z-50 flex w-[min(84vw,300px)] flex-col shadow-lift lg:hidden"
                initial={reduceMotion ? { opacity: 0 } : { x: "-100%" }}
                animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { x: "-100%" }}
                transition={{ duration: 0.32, ease: DRAWER_EASE }}
              >
                <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                <div className="flex items-center justify-between px-5 pb-6 pt-5">
                  <BrandLockup />
                  <Dialog.Close
                    aria-label="Close navigation"
                    className="grid h-9 w-9 place-items-center rounded-lg text-ink-foreground hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </Dialog.Close>
                </div>
                <SidebarNav layoutScope="drawer" onNavigate={close} />
                <SidebarAccount />
              </motion.aside>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
};

export const Sidebar = () => {
  const collapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const ToggleIcon = collapsed ? ChevronsRight : ChevronsLeft;

  return (
    <>
      <aside
        className={cn(
          "guilloche relative hidden h-dvh flex-shrink-0 flex-col transition-[width] duration-300 ease-out-expo lg:flex",
          collapsed ? "w-[76px]" : "w-64",
        )}
      >
        <div className={cn("flex items-center pb-6 pt-6", collapsed ? "justify-center" : "px-6")}>
          <BrandLockup showName={!collapsed} />
        </div>
        <SidebarNav collapsed={collapsed} layoutScope="rail" />
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
          className={cn(
            "mx-3 mb-2 flex h-9 items-center gap-3 rounded-lg px-3 text-xs font-medium text-ink-muted hover:bg-white/[0.06] hover:text-white",
            collapsed && "justify-center px-0",
          )}
        >
          <ToggleIcon className="h-4 w-4" aria-hidden="true" />
          {!collapsed && "Collapse"}
        </button>
        <SidebarAccount collapsed={collapsed} />
      </aside>
      <MobileNavDrawer />
    </>
  );
};
