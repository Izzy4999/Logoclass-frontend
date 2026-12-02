import { ModuleUnlockForm } from "@/components/academy/ModuleUnlockForm";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCurriculum } from "@/hooks/useCurriculum";
import { CARD } from "@/lib/form-styles";
import { cn } from "@/lib/utils";

/** The programme's modules are its top-level curriculum nodes, in order. */
export const ModuleUnlockList = ({ unitId }: { unitId: string }) => {
  const curriculum = useCurriculum({ unitId });

  return (
    <section className={cn(CARD, "p-5")} aria-labelledby="modules-heading">
      <h2 id="modules-heading" className="text-sm font-semibold">Modules and when they open</h2>
      <p className="text-xs text-muted-foreground">Build modules on the Curriculum page; each rule looks at the module before it.</p>
      {curriculum.isLoading && <Skeleton className="mt-3 h-24 w-full" />}
      {curriculum.isError && <p className="mt-3 text-sm text-destructive">The modules could not be loaded.</p>}
      {curriculum.data &&
        (curriculum.data.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">This programme has no modules yet.</p>
        ) : (
          <ul className="mt-1 divide-y divide-border">
            {curriculum.data.map((node, i) => (
              <ModuleUnlockForm key={`${node.id}-${node.unlockRule ?? ""}`} node={node} position={i + 1} />
            ))}
          </ul>
        ))}
    </section>
  );
};
