import { useState } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

import { inputClass } from "@/lib/form-styles";

interface PasswordFieldProps {
  id: string;
  registration: UseFormRegisterReturn;
  error?: string;
}

const FIELD_LABEL = "block text-sm font-medium text-foreground";
const FIELD_ERROR = "mt-1.5 text-xs font-medium text-destructive";

/** Current-password field with a show/hide toggle and the forgot-password link. */
export const PasswordField = ({ id, registration, error }: PasswordFieldProps) => {
  const [isShown, setIsShown] = useState(false);
  const Icon = isShown ? EyeOff : Eye;
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className={FIELD_LABEL}>Password</label>
        <Link to="/forgot-password" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
          Forgot password?
        </Link>
      </div>
      <div className="relative">
        <input
          {...registration}
          id={id}
          type={isShown ? "text" : "password"}
          autoComplete="current-password"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`${inputClass(Boolean(error))} pr-11`}
        />
        <button
          type="button"
          onClick={() => setIsShown((shown) => !shown)}
          aria-label={isShown ? "Hide password" : "Show password"}
          aria-pressed={isShown}
          className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-[calc(50%-2px)] place-items-center rounded-md text-muted-foreground hover:text-foreground"
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {error && <p id={errorId} className={FIELD_ERROR}>{error}</p>}
    </div>
  );
};
