import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CheckCircle2, Eye, EyeOff, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { useLogin } from "@/hooks/useLogin";
import { inputClass } from "@/lib/form-styles";

const loginSchema = z.object({
  email: z.string().email("Enter the email your school registered for you"),
  password: z.string().min(1, "Enter your password"),
});
type LoginForm = z.infer<typeof loginSchema>;

const FIELD_LABEL = "block text-sm font-medium text-foreground";
const FIELD_ERROR = "mt-1.5 text-xs font-medium text-destructive";

const Login = () => {
  const location = useLocation();
  const login = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const successMessage = (location.state as { message?: string } | null)?.message;
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });
  const PasswordIcon = showPassword ? EyeOff : Eye;

  return (
    <div>
      <h1 className="font-display text-[28px] font-semibold leading-tight tracking-[-0.015em]">Sign in</h1>
      <p className="mt-1.5 text-sm text-muted-foreground">Use the email and password your school gave you.</p>

      {successMessage && (
        <p role="status" className="mt-6 flex items-start gap-2 rounded-lg bg-success/10 px-3 py-2.5 text-sm text-success">
          <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {successMessage}
        </p>
      )}

      <form onSubmit={handleSubmit((values) => login.mutate(values))} className="mt-7 space-y-5" noValidate>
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

        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="password" className={FIELD_LABEL}>Password</label>
            <Link to="/forgot-password" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              {...register("password")}
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              className={`${inputClass(Boolean(errors.password))} pr-11`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((shown) => !shown)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-[calc(50%-2px)] place-items-center rounded-md text-muted-foreground hover:text-foreground"
            >
              <PasswordIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {errors.password && <p id="password-error" className={FIELD_ERROR}>{errors.password.message}</p>}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={login.isPending}>
          {login.isPending ? (
            <>
              <Loader2 className="animate-spin" aria-hidden="true" /> Signing in…
            </>
          ) : (
            <>
              Sign in <ArrowRight aria-hidden="true" />
            </>
          )}
        </Button>
      </form>

      <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
        Setting up a new school?{" "}
        <Link to="/register" className="font-semibold text-primary underline-offset-4 hover:underline">
          Register your school
        </Link>
      </p>
    </div>
  );
};

export default Login;
