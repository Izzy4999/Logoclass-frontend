import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { PasswordField } from "@/components/school-identity/PasswordField";
import { SubmitSignInButton } from "@/components/school-identity/SubmitSignInButton";
import { useAdmissionLogin } from "@/hooks/useLogin";
import { inputClass } from "@/lib/form-styles";
import { admissionSignInSchema, type AdmissionSignInForm as AdmissionSignInValues } from "@/schemas/sign-in";

const FIELD_LABEL = "block text-sm font-medium text-foreground";
const FIELD_ERROR = "mt-1.5 text-xs font-medium text-destructive";

/** Pupil sign-in on a school's page: the school is the page's, never typed. */
export const AdmissionSignInForm = ({ schoolSlug }: { schoolSlug: string }) => {
  const login = useAdmissionLogin();
  const { register, handleSubmit, formState: { errors } } = useForm<AdmissionSignInValues>({
    resolver: zodResolver(admissionSignInSchema),
  });

  return (
    <form
      onSubmit={handleSubmit((values) => login.mutate({ ...values, school: schoolSlug }))}
      className="space-y-5"
      noValidate
    >
      <div>
        <label htmlFor="admission-number" className={FIELD_LABEL}>Admission number</label>
        <input
          {...register("admissionNumber")}
          id="admission-number"
          autoComplete="username"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="e.g. GFA/2024/017"
          aria-invalid={Boolean(errors.admissionNumber)}
          aria-describedby={errors.admissionNumber ? "admission-number-error" : undefined}
          className={`${inputClass(Boolean(errors.admissionNumber))} font-mono uppercase tracking-wide placeholder:normal-case placeholder:font-sans placeholder:tracking-normal`}
        />
        {errors.admissionNumber && (
          <p id="admission-number-error" className={FIELD_ERROR}>{errors.admissionNumber.message}</p>
        )}
      </div>
      <PasswordField id="admission-password" registration={register("password")} error={errors.password?.message} />
      <SubmitSignInButton isPending={login.isPending} />
    </form>
  );
};
