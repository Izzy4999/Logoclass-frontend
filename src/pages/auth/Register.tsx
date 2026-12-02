import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Building2, User, Mail, ArrowRight, MapPin, Globe, Phone, Layers } from "lucide-react";

import { PlanPicker } from "@/components/auth/PlanPicker";
import { useOfferedPlans } from "@/hooks/useOfferedPlans";
import { useRegisterSchool } from "@/hooks/useRegisterSchool";
import { INSTITUTION_TYPE_LABEL } from "@/lib/academic";
import { cn } from "@/lib/utils";
import {
  registerSchoolSchema,
  type RegisterSchoolInput,
  type RegisterSchoolValues,
} from "@/schemas/register-school";
import type { InstitutionType } from "@/types/academic";

const INSTITUTION_TYPES = Object.keys(INSTITUTION_TYPE_LABEL) as InstitutionType[];

function Field({
  label, icon: Icon, error, children,
}: {
  label: string;
  icon: React.ElementType;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-slate-700 mb-1.5">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none z-10" />
        {children}
      </div>
      {error && (
        <p className="text-[12px] text-red-500 mt-1.5 flex items-center gap-1">
          <span className="font-bold">!</span> {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (hasError?: boolean) =>
  cn(
    "w-full pl-9 pr-4 py-2.5 text-sm rounded-xl outline-none transition-all",
    "border bg-slate-50 placeholder:text-slate-400",
    "focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white",
    hasError
      ? "border-red-400 bg-red-50/40 focus:ring-red-400/20 focus:border-red-400"
      : "border-slate-200 hover:border-slate-300"
  );

export default function Register() {
  const offeredPlans = useOfferedPlans();
  const registerSchool = useRegisterSchool();

  const { register, handleSubmit, control, formState: { errors } } =
    useForm<RegisterSchoolInput, unknown, RegisterSchoolValues>({
      resolver: zodResolver(registerSchoolSchema),
      defaultValues: { institutionType: "SCHOOL", schoolAddress: "", schoolWebsite: "", adminPhone: "" },
    });
  const institutionType = useWatch({ control, name: "institutionType" });

  const submit = handleSubmit((values) => registerSchool.mutate(values));
  const success = registerSchool.isSuccess;

  // ── Success screen ────────────────────────────────────────────
  if (success) {
    return (
      <motion.div
        className="text-center py-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <div className="flex items-center justify-center mb-4">
          <div className="h-16 w-16 rounded-full bg-emerald-50 border-4 border-emerald-100 flex items-center justify-center">
            <CheckCircle2 className="h-8 w-8 text-emerald-500" />
          </div>
        </div>
        <h2 className="text-[1.4rem] font-extrabold text-[#1E3A8A] mb-2">Application Submitted!</h2>
        <p className="text-[13px] text-slate-500 mb-6 max-w-xs mx-auto leading-relaxed">
          Your school registration is pending approval. You'll receive login credentials
          by email once your account is activated.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-sm text-blue-600 font-semibold hover:underline"
        >
          ← Back to login
        </Link>
      </motion.div>
    );
  }

  // ── Form ──────────────────────────────────────────────────────
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-[1.6rem] font-extrabold text-[#1E3A8A] tracking-tight leading-tight">
          Register your school 🏫
        </h2>
        <p className="text-[13px] text-slate-500 mt-1">
          Get started on LogosClass — it's free to apply
        </p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        {/* School name */}
        <Field label="School name" icon={Building2} error={errors.schoolName?.message}>
          <input
            {...register("schoolName")}
            placeholder="e.g. Greenfield Academy"
            className={inputCls(!!errors.schoolName)}
          />
        </Field>

        {/* Institution type */}
        <Field label="What do you run?" icon={Layers} error={errors.institutionType?.message}>
          <select {...register("institutionType")} className={inputCls(!!errors.institutionType)}>
            {INSTITUTION_TYPES.map((type) => (
              <option key={type} value={type}>{INSTITUTION_TYPE_LABEL[type]}</option>
            ))}
          </select>
        </Field>

        <Field label="Address (optional)" icon={MapPin} error={errors.schoolAddress?.message}>
          <input
            {...register("schoolAddress")}
            placeholder="12 Admiralty Way, Lekki, Lagos"
            className={inputCls(!!errors.schoolAddress)}
          />
        </Field>

        <Field label="Website (optional)" icon={Globe} error={errors.schoolWebsite?.message}>
          <input
            {...register("schoolWebsite")}
            type="url"
            placeholder="https://school.edu.ng"
            className={inputCls(!!errors.schoolWebsite)}
          />
        </Field>

        <PlanPicker
          plans={offeredPlans.data}
          isLoading={offeredPlans.isLoading}
          isError={offeredPlans.isError}
          institutionType={institutionType}
          registration={register("planId")}
          error={errors.planId?.message}
        />

        {/* First + Last name */}
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" icon={User} error={errors.adminFirstName?.message}>
            <input
              {...register("adminFirstName")}
              placeholder="Favour"
              className={inputCls(!!errors.adminFirstName)}
            />
          </Field>
          <Field label="Last name" icon={User} error={errors.adminLastName?.message}>
            <input
              {...register("adminLastName")}
              placeholder="Taiwo"
              className={inputCls(!!errors.adminLastName)}
            />
          </Field>
        </div>

        {/* Email */}
        <Field label="Email address" icon={Mail} error={errors.adminEmail?.message}>
          <input
            {...register("adminEmail")}
            type="email"
            autoComplete="email"
            placeholder="admin@school.edu.ng"
            className={inputCls(!!errors.adminEmail)}
          />
        </Field>

        <Field label="Phone number (optional)" icon={Phone} error={errors.adminPhone?.message}>
          <input
            {...register("adminPhone")}
            type="tel"
            autoComplete="tel"
            placeholder="+234 801 234 5678"
            className={inputCls(!!errors.adminPhone)}
          />
        </Field>

        {/* Submit */}
        <button
          type="submit"
          disabled={registerSchool.isPending || !offeredPlans.data?.length}
          className={cn(
            "w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm",
            "bg-gradient-to-r from-[#1E40AF] to-[#2563EB] hover:from-[#1E3A8A] hover:to-[#1E40AF]",
            "text-white shadow-sm hover:shadow-md transition-all active:scale-[0.99]",
            "disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none"
          )}
        >
          {registerSchool.isPending ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
          ) : (
            <>Register school <ArrowRight className="h-4 w-4" /></>
          )}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-slate-100 text-center">
        <p className="text-[13px] text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">
            Sign in →
          </Link>
        </p>
      </div>
    </div>
  );
}
