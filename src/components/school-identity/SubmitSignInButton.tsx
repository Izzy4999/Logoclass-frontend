import { ArrowRight, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/Button";

export const SubmitSignInButton = ({ isPending }: { isPending: boolean }) => (
  <Button type="submit" size="lg" className="w-full" disabled={isPending}>
    {isPending ? (
      <>
        <Loader2 className="animate-spin" aria-hidden="true" /> Signing in…
      </>
    ) : (
      <>
        Sign in <ArrowRight aria-hidden="true" />
      </>
    )}
  </Button>
);
