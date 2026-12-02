import { Loader2 } from "lucide-react";

import { useToggleTenantFeature } from "@/hooks/useToggleTenantFeature";
import { FEATURE_GROUPS, FEATURE_LABELS, isFeatureOn } from "@/lib/features";
import type { FeatureKey, TenantFeature } from "@/types/tenant";

interface TenantFeaturePanelProps {
  tenantId: string;
  features: TenantFeature[];
}

export const TenantFeaturePanel = ({ tenantId, features }: TenantFeaturePanelProps) => {
  const toggle = useToggleTenantFeature(tenantId);
  const pendingFeature: FeatureKey | undefined = toggle.isPending ? toggle.variables?.feature : undefined;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <h3 className="font-semibold text-foreground mb-1">Features</h3>
      <p className="text-xs text-muted-foreground mb-4">
        A switched-off feature is refused by the API for every user in this school.
      </p>
      {features.length === 0 ? (
        <p className="text-sm text-muted-foreground">No feature settings returned for this school.</p>
      ) : (
        <div className="space-y-5">
          {FEATURE_GROUPS.map((group) => (
            <section key={group.title} aria-labelledby={`feature-group-${group.title}`}>
              <h4
                id={`feature-group-${group.title}`}
                className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1"
              >
                {group.title}
              </h4>
              {group.features.map((feature) => {
                const enabled = isFeatureOn(features, feature);
                const isPending = pendingFeature === feature;
                return (
                  <div
                    key={feature}
                    className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0"
                  >
                    <span className="text-sm">{FEATURE_LABELS[feature]}</span>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={FEATURE_LABELS[feature]}
                      disabled={toggle.isPending}
                      onClick={() => toggle.mutate({ feature, enabled: !enabled })}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2 py-0.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60 ${
                        enabled
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                      }`}
                    >
                      {isPending && <Loader2 className="h-3 w-3 animate-spin" />}
                      {enabled ? "Enabled" : "Disabled"}
                    </button>
                  </div>
                );
              })}
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
