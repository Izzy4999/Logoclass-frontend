import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import { SchoolRegistrationForm } from "@/components/auth/SchoolRegistrationForm";
import { useRegisterSchool } from "@/hooks/useRegisterSchool";

export default function Register() {
  const registerSchool = useRegisterSchool();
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

      <SchoolRegistrationForm
        onSubmit={(values) => registerSchool.mutate(values)}
        isPending={registerSchool.isPending}
        submitLabel="Register school"
        pendingLabel="Submitting…"
      />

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
