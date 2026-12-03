import { LayoutGrid } from "lucide-react";

import { Switch } from "@/components/ui/Switch";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { useShowAllFeatures } from "@/hooks/useShowAllFeatures";

/** Lets a school opt out of type-based menus, e.g. a secondary school that also runs cohorts. */
export const ShowAllFeaturesPanel = () => {
  const { showAllFeatures } = useSchoolLabels();
  const toggle = useShowAllFeatures();

  return (
    <section aria-labelledby="show-all-heading" className="mt-6 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <div className="flex items-start gap-4">
        <span className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary">
          <LayoutGrid className="h-4 w-4" aria-hidden />
        </span>
        <div className="flex-1">
          <h2 id="show-all-heading" className="text-sm font-semibold">Show all features</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Menus and fields follow your school type, so a secondary school does not see cohorts or course registration.
            Turn this on to show everything your plan includes, for staff and students alike.
          </p>
        </div>
        <Switch
          checked={showAllFeatures}
          pending={toggle.isPending}
          labelledBy="show-all-heading"
          onChange={(next) => toggle.mutate(next)}
        />
      </div>
    </section>
  );
};
