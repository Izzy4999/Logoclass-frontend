import { FileText, Mic, Sparkles } from "lucide-react";

import { AiStatusBadge } from "@/components/ai/AiStatusBadge";
import EmptyState from "@/components/shared/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { Switch } from "@/components/ui/Switch";
import { useAuth } from "@/hooks/useAuth";
import { useLessonAiSources } from "@/hooks/useLessonAiSources";
import { useMaterialAiUsage } from "@/hooks/useMaterialAiUsage";

/** What the AI may read for this lesson: class transcripts, and materials a teacher switched on. */
export function LessonAiSourcesPanel({ lessonId }: { lessonId: string }) {
  const { can } = useAuth();
  const canManage = can("MANAGE_LESSONS");
  const { data: sources, isLoading, isError } = useLessonAiSources(lessonId);
  const usage = useMaterialAiUsage(lessonId);

  return (
    <section aria-labelledby="ai-sources-heading" className="rounded-xl border border-slate-200 bg-white shadow-sm p-6">
      <h2 id="ai-sources-heading" className="text-base font-semibold flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-primary" aria-hidden />
        What the AI can read
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Recorded classes are transcribed automatically. Materials are only read once a teacher switches them on.
      </p>

      {isLoading && <Skeleton className="mt-4 h-24 w-full" />}
      {isError && <EmptyState title="Could not load AI sources" description="Try again in a moment." />}
      {sources && sources.transcripts.length + sources.materials.length === 0 && (
        <EmptyState title="Nothing to read yet" description="Record a class or attach a file to this lesson." />
      )}

      {sources && (
        <ul className="mt-4 divide-y divide-slate-100">
          {sources.transcripts.map((t) => (
            <li key={t.liveClassId} className="flex items-center gap-3 py-3 text-sm">
              <Mic className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
              <span className="flex-1 truncate">{t.title}</span>
              <AiStatusBadge status={t.status} />
            </li>
          ))}
          {sources.materials.map((m) => {
            const labelId = `ai-material-${m.materialId}`;
            return (
              <li key={m.materialId} className="flex items-center gap-3 py-3 text-sm">
                <FileText className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                <span id={labelId} className="flex-1 truncate">
                  {m.title}
                </span>
                <AiStatusBadge status={m.status} />
                {canManage && (
                  <Switch
                    checked={m.aiUsable}
                    labelledBy={labelId}
                    pending={usage.isPending && usage.variables?.materialId === m.materialId}
                    onChange={(aiUsable) => usage.mutate({ materialId: m.materialId, aiUsable })}
                  />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
