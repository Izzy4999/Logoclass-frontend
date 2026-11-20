import { PowerOff } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";

export const FeatureDisabledNotice = () => (
  <EmptyState
    icon={PowerOff}
    title="Not available for your school"
    description="This feature is switched off for your school. Contact Logoclass support if you need it."
  />
);
