import { useEffect } from "react";
import { useBlocker } from "react-router-dom";

const LEAVE_MESSAGE = "You have scores that are not saved. Leave and lose them?";

/** Asks before leaving the page (in the app or by closing the tab) while typed scores are unsaved. */
export const useUnsavedChangesWarning = (hasUnsaved: boolean): void => {
  const blocker = useBlocker(hasUnsaved);

  useEffect(() => {
    if (blocker.state !== "blocked") return;
    if (window.confirm(LEAVE_MESSAGE)) blocker.proceed();
    else blocker.reset();
  }, [blocker]);

  useEffect(() => {
    if (!hasUnsaved) return;
    const warn = (event: BeforeUnloadEvent): void => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasUnsaved]);
};
