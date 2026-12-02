import { SIGN_IN_METHOD, type SignInMethod } from "@/lib/school-identity";
import { cn } from "@/lib/utils";

const METHODS: { value: SignInMethod; label: string }[] = [
  { value: SIGN_IN_METHOD.ADMISSION, label: "Admission number" },
  { value: SIGN_IN_METHOD.EMAIL, label: "Email" },
];

interface SignInMethodTabsProps {
  value: SignInMethod;
  onChange: (method: SignInMethod) => void;
}

/** Pupils without an email use their admission number; staff and parents use email. */
export const SignInMethodTabs = ({ value, onChange }: SignInMethodTabsProps) => (
  <div role="tablist" aria-label="Sign in with" className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
    {METHODS.map((method) => {
      const isActive = method.value === value;
      return (
        <button
          key={method.value}
          type="button"
          role="tab"
          aria-selected={isActive}
          onClick={() => onChange(method.value)}
          className={cn(
            "h-9 rounded-md text-[13px] font-semibold transition-[background-color,color,box-shadow] duration-150 active:scale-[0.98]",
            isActive ? "bg-card text-foreground shadow-button" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {method.label}
        </button>
      );
    })}
  </div>
);
