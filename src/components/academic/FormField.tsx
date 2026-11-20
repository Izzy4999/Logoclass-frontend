import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export const FormField = ({ label, htmlFor, error, hint, children }: FormFieldProps) => (
  <div>
    <label htmlFor={htmlFor} className="text-xs font-medium text-muted-foreground">
      {label}
    </label>
    {children}
    {error ? (
      <p className="text-xs text-destructive mt-1">{error}</p>
    ) : (
      hint && <p className="text-xs text-muted-foreground/80 mt-1">{hint}</p>
    )}
  </div>
);
