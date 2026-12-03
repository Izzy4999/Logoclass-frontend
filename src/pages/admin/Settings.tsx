import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Building2, CreditCard, Save, Loader2, CheckCircle2, AlertCircle, Palette } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import { tenantsApi } from "@/api/tenants";
import { CollectionStatusNotice } from "@/components/fees/CollectionStatusNotice";
import { SchoolBrandingPanel } from "@/components/school-identity/SchoolBrandingPanel";
import { RecordingConsentPanel } from "@/components/live-classes/RecordingConsentPanel";
import { ShowAllFeaturesPanel } from "@/components/academic/ShowAllFeaturesPanel";
import { StudyPartnerSettingsPanel } from "@/components/ai/study-partner/StudyPartnerSettingsPanel";
import { useAuth } from "@/hooks/useAuth";
import { FEATURE, userHasFeature } from "@/lib/features";

type Tab = "school" | "signin" | "payment";

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-3 gap-4 items-start py-3 border-b border-slate-50 last:border-0">
      <label className="text-sm font-medium text-muted-foreground pt-2">{label}</label>
      <div className="col-span-2">{children}</div>
    </div>
  );
}

function Input({ value, onChange, placeholder, type = "text" }: {
  value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white"
    />
  );
}

function SaveBar({ loading, onSave, onReset }: { loading: boolean; onSave: () => void; onReset: () => void }) {
  return (
    <div className="flex justify-end gap-2 pt-4 mt-2 border-t border-slate-100">
      <button onClick={onReset} className="px-4 py-2 text-sm border border-slate-200 rounded-lg text-muted-foreground hover:bg-slate-50">
        Reset
      </button>
      <button
        onClick={onSave}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        Save changes
      </button>
    </div>
  );
}

export default function Settings() {
  const qc = useQueryClient();
  const [tab, setTab] = useState<Tab>("school");
  const { user } = useAuth();
  const showStudyPartner = userHasFeature(user, FEATURE.AI_STUDY_PARTNER);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  // School form state
  const [schoolForm, setSchoolForm] = useState({ address: "", website: "", timezone: "", language: "" });
  const [schoolSynced, setSchoolSynced] = useState(false);

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3000);
  };

  // ── Data ─────────────────────────────────────────────────────────────────────
  const { data: tenantData, isLoading: tLoad } = useQuery({
    queryKey: ["tenant-me"],
    queryFn: () => tenantsApi.getMe(),
  });

  const tenant = tenantData?.data?.data;
  // Fill the form once, when the school first loads (state adjusted during render, not in an effect).
  if (tenant && !schoolSynced) {
    setSchoolForm({ address: tenant.address ?? "", website: tenant.website ?? "", timezone: tenant.timezone, language: tenant.language });
    setSchoolSynced(true);
  }

  // ── Mutations ─────────────────────────────────────────────────────────────────
  const updateTenant = useMutation({
    mutationFn: (dto: Parameters<typeof tenantsApi.updateMe>[0]) => tenantsApi.updateMe(dto),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["tenant-me"] }); showToast("School info updated"); },
    onError: () => showToast("Failed to update school info", false),
  });

  if (tLoad) return <LoadingSpinner />;

  const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: "school",  label: "School Info", icon: Building2  },
    { key: "signin",  label: "Sign-in page", icon: Palette   },
    { key: "payment", label: "Payment",     icon: CreditCard },
  ];

  return (
    <div className={tab === "signin" ? "max-w-4xl" : "max-w-2xl"}>
      <PageHeader title="Settings" description="Manage your school's configuration and integrations" />

      {/* Toast */}
      {toast && (
        <div className={`flex items-center gap-2 mb-4 px-4 py-3 rounded-lg text-sm ${toast.ok ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
          {toast.ok ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          {toast.msg}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 border-b border-slate-200 mb-6">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              tab === key ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* ── School Info Tab ─────────────────────────────────────────────── */}
      {tab === "school" && tenant && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <FieldRow label="School name">
            <p className="text-sm font-medium pt-2">{tenant.name}</p>
            <p className="text-xs text-muted-foreground">Contact support to change school name</p>
          </FieldRow>
          <FieldRow label="Slug">
            <code className="text-sm bg-slate-50 px-2 py-1.5 rounded border border-slate-200 block font-mono">{tenant.slug}</code>
          </FieldRow>
          <FieldRow label="Status">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border mt-1 ${
              tenant.status === "ACTIVE" ? "bg-green-100 text-green-700 border-green-200" : "bg-yellow-100 text-yellow-700 border-yellow-200"
            }`}>
              {tenant.status}
            </span>
          </FieldRow>
          <FieldRow label="Website">
            <Input value={schoolForm.website} onChange={v => setSchoolForm(f => ({ ...f, website: v }))} placeholder="https://yourschool.edu.ng" />
          </FieldRow>
          <FieldRow label="Address">
            <Input value={schoolForm.address} onChange={v => setSchoolForm(f => ({ ...f, address: v }))} placeholder="123 School Road, Lagos" />
          </FieldRow>
          <FieldRow label="Timezone">
            <Input value={schoolForm.timezone} onChange={v => setSchoolForm(f => ({ ...f, timezone: v }))} placeholder="Africa/Lagos" />
          </FieldRow>
          <FieldRow label="Language">
            <Input value={schoolForm.language} onChange={v => setSchoolForm(f => ({ ...f, language: v }))} placeholder="en" />
          </FieldRow>
          <SaveBar
            loading={updateTenant.isPending}
            onSave={() => updateTenant.mutate({ address: schoolForm.address, website: schoolForm.website, timezone: schoolForm.timezone, language: schoolForm.language })}
            onReset={() => {
              if (tenant) setSchoolForm({ address: tenant.address ?? "", website: tenant.website ?? "", timezone: tenant.timezone, language: tenant.language });
            }}
          />
        </div>
      )}
      {tab === "school" && tenant && <RecordingConsentPanel consentAt={tenant.recordingConsentAt ?? null} />}
      {tab === "school" && tenant && <ShowAllFeaturesPanel />}
      {tab === "school" && showStudyPartner && <StudyPartnerSettingsPanel />}

      {tab === "signin" && <SchoolBrandingPanel />}

      {tab === "payment" && <CollectionStatusNotice />}
    </div>
  );
}
