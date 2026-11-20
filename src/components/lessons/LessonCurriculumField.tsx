import { useState } from "react";
import { useFormContext } from "react-hook-form";

import { CurriculumOwnerPicker, type OwnerChoice, type OwnerKind } from "@/components/academic/CurriculumOwnerPicker";
import { FormField } from "@/components/academic/FormField";
import { useCurriculum } from "@/hooks/useCurriculum";
import { inputClass } from "@/lib/form-styles";
import { flattenTree } from "@/lib/tree";
import type { LessonForm } from "@/schemas/lesson";
import type { CurriculumOwner } from "@/types/academic";
import type { Lesson } from "@/types/lesson";

interface LessonCurriculumFieldProps {
  lesson: Lesson | undefined;
}

const INDENT = "   ";

const ownerQuery = (owner: OwnerChoice | null): CurriculumOwner | null =>
  owner && (owner.kind === "subject" ? { subjectId: owner.id } : { unitId: owner.id });

/** Starts on the lesson's own subject, since a subject's curriculum is where a placed lesson usually sits. */
const initialOwner = (lesson: Lesson | undefined): OwnerChoice | null =>
  lesson?.subject ? { kind: "subject", id: lesson.subject.id, name: lesson.subject.name } : null;

/** Where the lesson sits in a subject's or programme's curriculum; the server cannot remove a placement, only move it. */
export const LessonCurriculumField = ({ lesson }: LessonCurriculumFieldProps) => {
  const { register, setValue, formState: { errors } } = useFormContext<LessonForm>();
  const [owner, setOwner] = useState<OwnerChoice | null>(() => initialOwner(lesson));
  const [kind, setKind] = useState<OwnerKind>(owner?.kind ?? "subject");
  const { data: tree, isLoading } = useCurriculum(ownerQuery(owner));
  const current = lesson?.curriculumNode ?? null;
  const nodes = flattenTree(tree ?? []).filter((node) => node.id !== current?.id);

  const chooseOwner = (choice: OwnerChoice | null): void => {
    setOwner(choice);
    if (choice?.kind === "subject") setValue("subjectId", choice.id);
  };

  const hint = !owner
    ? "Choose whose curriculum to browse"
    : isLoading
      ? "Loading curriculum…"
      : nodes.length === 0 && !current
        ? "This curriculum has no items yet; add them on the Curriculum screen"
        : undefined;

  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">Place in curriculum</p>
      <CurriculumOwnerPicker value={owner} kind={kind} onKindChange={setKind} onChange={chooseOwner} />
      <FormField label="Curriculum item" htmlFor="lesson-curriculum-node" error={errors.curriculumNodeId?.message} hint={hint}>
        <select id="lesson-curriculum-node" {...register("curriculumNodeId")} className={inputClass(Boolean(errors.curriculumNodeId))}>
          {current ? <option value={current.id}>{current.title} (current)</option> : <option value="">Not in a curriculum</option>}
          {nodes.map((node) => (
            <option key={node.id} value={node.id}>
              {INDENT.repeat(node.depth)}{node.typeLabel}: {node.title}
            </option>
          ))}
        </select>
      </FormField>
    </div>
  );
};
