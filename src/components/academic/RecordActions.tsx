import { Edit2, Trash2 } from "lucide-react";

import { DANGER_ICON_BUTTON, ICON_BUTTON } from "@/lib/form-styles";

interface RecordActionsProps {
  name: string;
  onEdit: () => void;
  onDelete: () => void;
}

export const RecordActions = ({ name, onEdit, onDelete }: RecordActionsProps) => (
  <div className="flex items-center gap-1">
    <button type="button" aria-label={`Edit ${name}`} onClick={onEdit} className={ICON_BUTTON}>
      <Edit2 className="h-3.5 w-3.5" />
    </button>
    <button type="button" aria-label={`Delete ${name}`} onClick={onDelete} className={DANGER_ICON_BUTTON}>
      <Trash2 className="h-3.5 w-3.5" />
    </button>
  </div>
);
