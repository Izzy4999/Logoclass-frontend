import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { useInviteStaff } from "@/hooks/usePlatformStaff";
import { inputClass } from "@/lib/form-styles";
import { PLATFORM_ROLE_DESCRIPTIONS, PLATFORM_ROLE_LABELS, PLATFORM_ROLES } from "@/lib/platform";
import { type InviteStaffInput, inviteStaffSchema } from "@/schemas/platform";

const FIELDS = [
  { name: "firstName", label: "First name", autoComplete: "given-name" },
  { name: "lastName", label: "Last name", autoComplete: "family-name" },
  { name: "email", label: "Work email", autoComplete: "email" },
] as const;

/** Invites one platform staff member; they get a temporary password by email. */
export const InviteStaffForm = ({ onDone }: { onDone: () => void }) => {
  const invite = useInviteStaff(onDone);
  const { register, handleSubmit, formState: { errors } } = useForm<InviteStaffInput>({
    resolver: zodResolver(inviteStaffSchema),
    defaultValues: { firstName: "", lastName: "", email: "", platformRole: "SUPPORT" },
  });

  return (
    <form onSubmit={handleSubmit((values) => invite.mutate(values))} className="grid gap-3">
      {FIELDS.map((field) => (
        <label key={field.name} className="block text-[13px] font-medium">
          {field.label}
          <input autoComplete={field.autoComplete} {...register(field.name)} className={inputClass(!!errors[field.name])} />
          {errors[field.name] && <span className="mt-1 block text-xs text-destructive">{errors[field.name]?.message}</span>}
        </label>
      ))}
      <fieldset className="grid gap-2">
        <legend className="mb-1 text-[13px] font-medium">Role</legend>
        {PLATFORM_ROLES.map((role) => (
          <label
            key={role}
            className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border p-2.5 text-sm has-[:checked]:border-primary has-[:checked]:bg-accent/60"
          >
            <input type="radio" value={role} {...register("platformRole")} className="mt-1" />
            <span>
              <span className="font-medium">{PLATFORM_ROLE_LABELS[role]}</span>
              <span className="block text-xs text-muted-foreground">{PLATFORM_ROLE_DESCRIPTIONS[role]}</span>
            </span>
          </label>
        ))}
        {errors.platformRole && <span className="text-xs text-destructive">{errors.platformRole.message}</span>}
      </fieldset>
      <div className="mt-2 flex justify-end gap-2">
        <Button variant="secondary" onClick={onDone}>Cancel</Button>
        <Button type="submit" disabled={invite.isPending}>Send invitation</Button>
      </div>
    </form>
  );
};
