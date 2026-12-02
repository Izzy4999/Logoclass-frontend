import { useAcademicUnits } from "@/hooks/useAcademicUnits";

const INDENT = "  ";

/** The school's academic units as <option>s, indented by depth, for picking a student's or offering's programme. */
export const ProgrammeOptions = () => {
  const { data } = useAcademicUnits();
  return (
    <>
      {data?.ordered.map((unit) => (
        <option key={unit.id} value={unit.id}>
          {INDENT.repeat(unit.depth)}
          {unit.name} ({unit.typeLabel})
        </option>
      ))}
    </>
  );
};
