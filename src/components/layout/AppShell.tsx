import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { CommandPalette } from "@/components/layout/CommandPalette";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import AnimatedPage from "@/components/ui/AnimatedPage";
import { useAuth } from "@/hooks/useAuth";
import { useUnreadNotificationsSeed } from "@/hooks/useUnreadNotificationsSeed";
import { connectSocket, disconnectSocket } from "@/lib/socket";

export const AppShell = () => {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const { user } = useAuth();
  useUnreadNotificationsSeed(user?.id);

  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (!user?.id) return;
    connectSocket();
    return () => disconnectSocket();
  }, [user?.id]);

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:shadow-lift"
      >
        Skip to main content
      </a>
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header />
        <main ref={mainRef} id="main-content" className="flex-1 overflow-y-auto px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pt-8">
          <AnimatePresence mode="wait" initial={false}>
            <AnimatedPage key={location.pathname}>
              <Outlet />
            </AnimatedPage>
          </AnimatePresence>
        </main>
      </div>
      <CommandPalette />
    </div>
  );
};
