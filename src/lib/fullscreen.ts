import { toast } from "@/lib/toast";

/** Must run inside a click; a refusal (unsupported or blocked) is told to the student and the exam goes on. */
export const requestFullscreen = (): void => {
  document.documentElement.requestFullscreen().catch(() => {
    toast.info("Fullscreen is not available", "You can still sit the exam. Leaving the tab is still recorded.");
  });
};
