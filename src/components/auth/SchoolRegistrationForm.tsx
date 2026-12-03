import type { ElementType, ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Building2, Globe, Layers, Loader2, Mail, MapPin, Phone, User } from "lucide-react";

import { PlanPicker } from "@/components/auth/PlanPicker";
import { useOfferedPlans } from "@/hooks/useOfferedPlans";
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
  icon: ElementType;
  error?: string;
  children: ReactNode;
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

interface SchoolRegistrationFormProps {
  onSubmit: (values: RegisterSchoolValues) => void;
  isPending: boolean;
  submitLabel: string;
  pendingLabel: string;
}

/** School + first-admin fields shared by self-registration and super-admin school creation. */
export const SchoolRegistrationForm = ({ onSubmit, isPending, submitLabel, pendingLabel }: SchoolRegistrationFormProps) => {
  const offeredPlans = useOfferedPlans();
  const { register, handleSubmit, control, formState: { errors } } =
    useForm<RegisterSchoolInput, unknown, RegisterSchoolValues>({
      resolver: zodResolver(registerSchoolSchema),
      defaultValues: { institutionType: "SCHOOL", schoolAddress: "", schoolWebsite: "", adminPhone: "" },
    });
  const institutionType = useWatch({ control, name: "institutionType" });
  const submit = handleSubmit(onSubmit);

  return (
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
        disabled={isPending || !offeredPlans.data?.length}
        className={cn(
          "w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-semibold text-sm",
          "bg-gradient-to-r from-[#1E40AF] to-[#2563EB] hover:from-[#1E3A8A] hover:to-[#1E40AF]",
          "text-white shadow-sm hover:shadow-md transition-all active:scale-[0.99]",
          "disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 disabled:shadow-none"
        )}
      >
        {isPending ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> {pendingLabel}</>
        ) : (
          <>{submitLabel} <ArrowRight className="h-4 w-4" /></>
        )}
      </button>
    </form>
  );
};
