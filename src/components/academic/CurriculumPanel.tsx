import { useState } from "react";
import { BookPlus, Edit2, ListTree, Plus, Trash2 } from "lucide-react";

import ConfirmDialog from "@/components/shared/ConfirmDialog";
import EmptyState from "@/components/shared/EmptyState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { CurriculumLessonFormModal } from "@/components/academic/CurriculumLessonFormModal";
import { CurriculumNodeFormModal, type NodeFormTarget } from "@/components/academic/CurriculumNodeFormModal";
import { TreeRow } from "@/components/academic/TreeRow";
import { useCurriculum } from "@/hooks/useCurriculum";
import { useCurriculumMutations } from "@/hooks/useCurriculumMutations";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { suggestedTypeLabel } from "@/lib/academic";
import { CARD, DANGER_ICON_BUTTON, ICON_BUTTON, PRIMARY_BUTTON } from "@/lib/form-styles";
import { flattenTree } from "@/lib/tree";
import type { CurriculumNode, CurriculumOwner, TreeItem } from "@/types/academic";

interface CurriculumPanelProps {
  owner: CurriculumOwner;
  ownerName: string;
}

const lessonCount = (node: CurriculumNode): string =>
  node._count.lessons === 1 ? "1 lesson" : `${node._count.lessons} lessons`;

export const CurriculumPanel = ({ owner, ownerName }: CurriculumPanelProps) => {
  const { data: tree, isLoading, isError, refetch } = useCurriculum(owner);
  const { labels } = useSchoolLabels();
  const { remove } = useCurriculumMutations();
  const [formTarget, setFormTarget] = useState<NodeFormTarget | null>(null);
  const [lessonNode, setLessonNode] = useState<CurriculumNode | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CurriculumNode | null>(null);

  const addUnder = (parent: TreeItem<CurriculumNode> | null): void =>
    setFormTarget({
      mode: "create",
      owner,
      parent,
      suggestedType: suggestedTypeLabel(labels.curriculum, parent ? parent.depth + 1 : 0),
    });

  const topType = (suggestedTypeLabel(labels.curriculum, 0) || "item").toLowerCase();
  const rows = tree ? flattenTree(tree) : [];

  return (
    <section aria-labelledby="curriculum-heading" className={CARD}>
      <header className="flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-100">
        <div>
          <h2 id="curriculum-heading" className="font-semibold text-foreground">{ownerName}</h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            {labels.curriculum.join(" → ")} → lessons
          </p>
        </div>
        <button type="button" onClick={() => addUnder(null)} className={PRIMARY_BUTTON}>
          <Plus className="h-4 w-4" /> Add {topType}
        </button>
      </header>

      {isLoading ? (
        <LoadingSpinner className="py-10" />
      ) : isError ? (
        <EmptyState
          title="Could not load the curriculum"
          description="Check your connection and try again."
          action={<button type="button" onClick={() => refetch()} className={PRIMARY_BUTTON}>Retry</button>}
        />
      ) : rows.length > 0 ? (
        <ul>
          {rows.map((node) => (
            <TreeRow
              key={node.id}
              depth={node.depth}
              title={node.title}
              typeLabel={node.typeLabel}
              meta={lessonCount(node)}
              actions={
                <>
                  <button type="button" aria-label={`Add a lesson to ${node.title}`} title="Add lesson" onClick={() => setLessonNode(node)} className={ICON_BUTTON}>
                    <BookPlus className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" aria-label={`Add under ${node.title}`} title="Add under" onClick={() => addUnder(node)} className={ICON_BUTTON}>
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" aria-label={`Edit ${node.title}`} title="Edit" onClick={() => setFormTarget({ mode: "edit", node })} className={ICON_BUTTON}>
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button type="button" aria-label={`Delete ${node.title}`} title="Delete" onClick={() => setDeleteTarget(node)} className={DANGER_ICON_BUTTON}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </>
              }
            />
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={ListTree}
          title="No curriculum yet"
          description={`Add a ${topType}, then break it down and attach lessons.`}
        />
      )}

      <CurriculumNodeFormModal target={formTarget} onClose={() => setFormTarget(null)} />
      <CurriculumLessonFormModal node={lessonNode} onClose={() => setLessonNode(null)} />
      <ConfirmDialog
        open={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteTarget && remove.mutate(deleteTarget.id, { onSettled: () => setDeleteTarget(null) })}
        loading={remove.isPending}
        title={`Delete ${deleteTarget?.typeLabel.toLowerCase() ?? "item"}`}
        message={`Delete "${deleteTarget?.title}"? An item that still has items or lessons under it is kept.`}
        confirmLabel="Delete"
      />
    </section>
  );
};
