import { useClassOptions } from "@/hooks/useClassOptions";
import { useCurrentTerms } from "@/hooks/useCurrentTerms";
import { useResultsSelection } from "@/hooks/useResultsSelection";
import { useSchoolLabels } from "@/hooks/useSchoolLabels";
import { useSubjectOptions } from "@/hooks/useSubjectOptions";
import { inputClass } from "@/lib/form-styles";

/** Class, term and subject for the results screen; the choice lives in the address. */
export const ResultFilters = () => {
  const { labels } = useSchoolLabels();
  const { classId, termId, subjectId, select } = useResultsSelection();
  const { data: classes } = useClassOptions();
  const { data: terms } = useCurrentTerms();
  const { data: subjects } = useSubjectOptions();

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <label className="text-xs font-medium text-muted-foreground">
        {labels.class.singular}
        <select value={classId} onChange={(e) => select({ classId: e.target.value })} className={inputClass()}>
          <option value="">Choose a {labels.class.singular.toLowerCase()}</option>
          {classes?.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </label>
      <label className="text-xs font-medium text-muted-foreground">
        {labels.term.singular}
        <select value={termId} onChange={(e) => select({ termId: e.target.value })} className={inputClass()}>
          <option value="">Choose a {labels.term.singular.toLowerCase()}</option>
          {terms?.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
        </select>
      </label>
      <label className="text-xs font-medium text-muted-foreground">
        {labels.subject.singular}
        <select value={subjectId} onChange={(e) => select({ subjectId: e.target.value })} className={inputClass()}>
          <option value="">Choose a {labels.subject.singular.toLowerCase()}</option>
          {subjects?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
    </div>
  );
};
