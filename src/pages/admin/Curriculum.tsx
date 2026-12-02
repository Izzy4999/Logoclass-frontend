import { useState } from "react";
import { ListTree } from "lucide-react";

import EmptyState from "@/components/shared/EmptyState";
import PageHeader from "@/components/shared/PageHeader";
import { CurriculumOwnerPicker, type OwnerChoice, type OwnerKind } from "@/components/academic/CurriculumOwnerPicker";
import { CurriculumPanel } from "@/components/academic/CurriculumPanel";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";

const CurriculumPage = () => {
  const { labels } = useSchoolLabels();
  const [kind, setKind] = useState<OwnerKind>("subject");
  const [choice, setChoice] = useState<OwnerChoice | null>(null);

  const changeKind = (next: OwnerKind): void => {
    setKind(next);
    setChoice(null);
  };

  return (
    <div>
      <PageHeader
        title="Curriculum"
        description={`Break a ${labels.subject.singular.toLowerCase()} or a programme into ${labels.curriculum.join(", ").toLowerCase()} and lessons.`}
      />
      <CurriculumOwnerPicker value={choice} kind={kind} onKindChange={changeKind} onChange={setChoice} />
      {choice ? (
        <CurriculumPanel
          key={choice.id}
          owner={choice.kind === "subject" ? { subjectId: choice.id } : { unitId: choice.id }}
          ownerName={choice.name}
        />
      ) : (
        <EmptyState icon={ListTree} title="Choose what to plan" description={`Pick a ${labels.subject.singular.toLowerCase()} or a programme above to see its curriculum.`} />
      )}
    </div>
  );
};

export default CurriculumPage;
