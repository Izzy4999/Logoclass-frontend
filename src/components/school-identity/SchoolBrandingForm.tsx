import type { ChangeEvent } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImageUp, Loader2 } from "lucide-react";

import { ColourField } from "@/components/school-identity/ColourField";
import { SchoolAddressCard } from "@/components/school-identity/SchoolAddressCard";
import { SchoolLogo } from "@/components/school-identity/SchoolLogo";
import { SignInPreview } from "@/components/school-identity/SignInPreview";
import { Button } from "@/components/ui/Button";
import { LOGO_TYPES, MAX_LOGO_BYTES, useSchoolBranding } from "@/hooks/useSchoolBranding";
import { schoolLogoPath } from "@/lib/school-identity";
import { toast } from "@/lib/toast";
import { schoolBrandingSchema, type SchoolBrandingForm as SchoolBrandingValues } from "@/schemas/branding";
import type { Tenant } from "@/types/tenant";

const formValuesOf = (school: Tenant): SchoolBrandingValues => ({
  brandPrimaryColor: school.brandPrimaryColor ?? "",
  brandSecondaryColor: school.brandSecondaryColor ?? "",
});

const LOGO_ACCEPT = LOGO_TYPES.join(",");

/** Logo upload and the two sign-in colours, with a preview drawn by the same theme rule as the real page. */
export const SchoolBrandingForm = ({ school }: { school: Tenant }) => {
  const { saveColours, uploadLogo } = useSchoolBranding();
  const { register, handleSubmit, control, setValue, reset, formState: { errors, isDirty } } = useForm<SchoolBrandingValues>({
    resolver: zodResolver(schoolBrandingSchema),
    values: formValuesOf(school),
  });
  const [primary, secondary] = useWatch({ control, name: ["brandPrimaryColor", "brandSecondaryColor"] });
  const pick = (field: keyof SchoolBrandingValues) => (colour: string) =>
    setValue(field, colour, { shouldDirty: true, shouldValidate: true });

  const chooseLogo = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!(LOGO_TYPES as readonly string[]).includes(file.type) || file.size > MAX_LOGO_BYTES) {
      toast.error("That logo can't be used", "Choose a PNG or JPEG under 2 MB.");
      return;
    }
    uploadLogo.mutate(file);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
      <form onSubmit={handleSubmit((values) => saveColours.mutate(values))} className="space-y-5" noValidate>
        <SchoolAddressCard slug={school.slug} code={school.code} />

        <div className="flex items-center gap-4 rounded-lg border border-border px-4 py-3">
          <SchoolLogo name={school.name} logoUrl={school.logo ? schoolLogoPath(school.slug) : null} />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-foreground">Logo</p>
            <p className="text-[13px] text-muted-foreground">PNG or JPEG, up to 2 MB. Square works best.</p>
          </div>
          <Button variant="secondary" size="sm" asChild disabled={uploadLogo.isPending}>
            <label className="cursor-pointer">
              {uploadLogo.isPending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <ImageUp aria-hidden="true" />}
              {uploadLogo.isPending ? "Uploading…" : "Upload"}
              <input type="file" accept={LOGO_ACCEPT} onChange={chooseLogo} className="sr-only" disabled={uploadLogo.isPending} />
            </label>
          </Button>
        </div>

        <ColourField
          id="brand-primary"
          label="Button colour"
          hint="The sign-in button and links. Must keep white text readable."
          value={primary}
          registration={register("brandPrimaryColor")}
          error={errors.brandPrimaryColor?.message}
          onPick={pick("brandPrimaryColor")}
        />
        <ColourField
          id="brand-secondary"
          label="Panel colour"
          hint="The dark panel behind your name and logo."
          value={secondary}
          registration={register("brandSecondaryColor")}
          error={errors.brandSecondaryColor?.message}
          onPick={pick("brandSecondaryColor")}
        />

        <div className="flex justify-end gap-2 border-t border-border pt-4">
          <Button variant="ghost" onClick={() => reset(formValuesOf(school))} disabled={!isDirty}>Reset</Button>
          <Button variant="secondary" onClick={() => saveColours.mutate({ brandPrimaryColor: "", brandSecondaryColor: "" })}>
            Use LogosClass colours
          </Button>
          <Button type="submit" disabled={saveColours.isPending || !isDirty}>
            {saveColours.isPending && <Loader2 className="animate-spin" aria-hidden="true" />}
            Save colours
          </Button>
        </div>
      </form>

      <div>
        <p className="mb-2 text-[13px] font-medium text-muted-foreground">Live preview</p>
        <SignInPreview
          school={{
            name: school.name,
            slug: school.slug,
            logoUrl: school.logo ? schoolLogoPath(school.slug) : null,
            primaryColor: errors.brandPrimaryColor ? null : primary || null,
            secondaryColor: errors.brandSecondaryColor ? null : secondary || null,
          }}
        />
      </div>
    </div>
  );
};
