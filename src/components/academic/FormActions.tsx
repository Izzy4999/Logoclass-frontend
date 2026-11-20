import { Loader2 } from "lucide-react";

import { PRIMARY_BUTTON, SECONDARY_BUTTON } from "@/lib/form-styles";

interface FormActionsProps {
  onCancel: () => void;
  submitLabel: string;
  isPending: boolean;
}

export const FormActions = ({ onCancel, submitLabel, isPending }: FormActionsProps) => (
  <div className="flex justify-end gap-2 pt-2">
    <button type="button" onClick={onCancel} className={SECONDARY_BUTTON}>
      Cancel
    </button>
    <button type="submit" disabled={isPending} className={PRIMARY_BUTTON}>
      {isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
      {submitLabel}
    </button>
  </div>
);
