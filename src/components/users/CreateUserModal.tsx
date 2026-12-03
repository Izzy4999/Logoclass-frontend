import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import type { z } from "zod";

import Modal from "@/components/shared/Modal";
import { Button } from "@/components/ui/Button";
import { inputClass } from "@/lib/form-styles";
import { createUserSchema, type CreateUserForm } from "@/schemas/user";
import type { Role } from "@/types/role";

interface CreateUserModalProps {
  open: boolean;
  roles: Role[];
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (values: CreateUserForm, done: () => void) => void;
}

type CreateUserInput = z.input<typeof createUserSchema>;

const LABEL = "text-sm font-medium text-foreground";
const ERROR = "mt-1 text-xs font-medium text-destructive";

// Parents are platform-wide accounts made by accepting a guardian invite; a school "Parent" user can never be linked to a child.
const SCHOOL_PARENT_ROLE = "Parent";

export const CreateUserModal = ({ open, roles, isSaving, onClose, onSubmit }: CreateUserModalProps) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<CreateUserInput, unknown, CreateUserForm>({
    resolver: zodResolver(createUserSchema),
  });
  const close = (): void => {
    reset();
    onClose();
  };

  return (
    <Modal open={open} onClose={close} title="Add a user">
      <form onSubmit={handleSubmit((values) => onSubmit(values, close))} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="new-first-name" className={LABEL}>First name</label>
            <input id="new-first-name" autoComplete="off" {...register("firstName")} className={inputClass(Boolean(errors.firstName))} />
            {errors.firstName && <p className={ERROR}>{errors.firstName.message}</p>}
          </div>
          <div>
            <label htmlFor="new-last-name" className={LABEL}>Last name</label>
            <input id="new-last-name" autoComplete="off" {...register("lastName")} className={inputClass(Boolean(errors.lastName))} />
            {errors.lastName && <p className={ERROR}>{errors.lastName.message}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="new-email" className={LABEL}>Email</label>
          <input id="new-email" type="email" autoComplete="off" {...register("email")} className={inputClass(Boolean(errors.email))} />
          {errors.email && <p className={ERROR}>{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="new-phone" className={LABEL}>
            Phone <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <input id="new-phone" type="tel" autoComplete="off" {...register("phone")} className={inputClass()} />
        </div>
        <div>
          <label htmlFor="new-admission-number" className={LABEL}>
            Admission number <span className="font-normal text-muted-foreground">(pupils; optional)</span>
          </label>
          <input
            id="new-admission-number"
            autoComplete="off"
            spellCheck={false}
            placeholder="e.g. GFA/2024/017"
            {...register("admissionNumber")}
            className={`${inputClass(Boolean(errors.admissionNumber))} font-mono uppercase placeholder:normal-case placeholder:font-sans`}
          />
          {errors.admissionNumber && <p className={ERROR}>{errors.admissionNumber.message}</p>}
        </div>
        <div>
          <label htmlFor="new-role" className={LABEL}>Role</label>
          <select id="new-role" {...register("roleId")} className={inputClass(Boolean(errors.roleId))}>
            <option value="">Choose a role</option>
            {roles.filter((role) => role.name !== SCHOOL_PARENT_ROLE).map((role) => (
              <option key={role.id} value={role.id}>{role.name}</option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">To add a parent, open the pupil and use Add guardian.</p>
          {errors.roleId && <p className={ERROR}>{errors.roleId.message}</p>}
        </div>
        <p className="rounded-lg bg-muted px-3 py-2.5 text-[13px] text-muted-foreground">
          We email them a temporary password, and they choose their own the first time they sign in.
        </p>
        <div className="flex justify-end gap-2 pt-1">
          <Button variant="secondary" onClick={close}>Cancel</Button>
          <Button type="submit" disabled={isSaving}>
            {isSaving && <Loader2 className="animate-spin" aria-hidden="true" />}
            Add user
          </Button>
        </div>
      </form>
    </Modal>
  );
};
