import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { PasswordField } from "@/components/school-identity/PasswordField";
import { SubmitSignInButton } from "@/components/school-identity/SubmitSignInButton";
import { useLogin } from "@/hooks/useLogin";
import { inputClass } from "@/lib/form-styles";
import { emailSignInSchema, type EmailSignInForm as EmailSignInValues } from "@/schemas/sign-in";

interface EmailSignInFormProps {
  /** Slug of the school whose page this is; the server checks the account belongs to it. */
  schoolSlug?: string;
}

const FIELD_LABEL = "block text-sm font-medium text-foreground";
const FIELD_ERROR = "mt-1.5 text-xs font-medium text-destructive";

export const EmailSignInForm = ({ schoolSlug }: EmailSignInFormProps) => {
  const login = useLogin();
  const { register, handleSubmit, formState: { errors } } = useForm<EmailSignInValues>({
    resolver: zodResolver(emailSignInSchema),
  });

  return (
    <form
      onSubmit={handleSubmit((values) => login.mutate({ ...values, ...(schoolSlug && { school: schoolSlug }) }))}
      className="space-y-5"
      noValidate
    >
      <div>
        <label htmlFor="email" className={FIELD_LABEL}>Email address</label>
        <input
          {...register("email")}
          id="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@school.edu.ng"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={inputClass(Boolean(errors.email))}
        />
        {errors.email && <p id="email-error" className={FIELD_ERROR}>{errors.email.message}</p>}
      </div>
      <PasswordField id="password" registration={register("password")} error={errors.password?.message} />
      <SubmitSignInButton isPending={login.isPending} />
    </form>
  );
};
