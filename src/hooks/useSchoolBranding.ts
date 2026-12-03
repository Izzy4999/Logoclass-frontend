import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { tenantsApi } from "@/api/tenants";
import { uploadsApi } from "@/api/uploads";
import { toastApiError } from "@/lib/api-error";
import { toast } from "@/lib/toast";
import type { SchoolBrandingForm } from "@/schemas/branding";

const TENANT_ME_KEY = ["tenant-me"] as const;
export const LOGO_TYPES = ["image/png", "image/jpeg"] as const;
export const MAX_LOGO_BYTES = 2 * 1024 * 1024;

/** The school's own settings plus saving its sign-in colours and logo. */
export const useSchoolBranding = () => {
  const queryClient = useQueryClient();
  const school = useQuery({
    queryKey: TENANT_ME_KEY,
    // Same cached shape as every other "tenant-me" reader (the whole response), unwrapped per reader.
    queryFn: () => tenantsApi.getMe(),
    select: (response) => response.data.data,
  });
  const refresh = (): void => {
    void queryClient.invalidateQueries({ queryKey: TENANT_ME_KEY });
    void queryClient.invalidateQueries({ queryKey: ["schools"] });
  };

  const saveColours = useMutation({
    mutationFn: (values: SchoolBrandingForm) =>
      tenantsApi.updateMe({
        brandPrimaryColor: values.brandPrimaryColor || null,
        brandSecondaryColor: values.brandSecondaryColor || null,
      }),
    onSuccess: () => {
      refresh();
      toast.success("Sign-in colours saved");
    },
    onError: toastApiError("Couldn't save the colours"),
  });

  const uploadLogo = useMutation({
    mutationFn: async (file: File) => {
      const uploaded = await uploadsApi.upload(file);
      return tenantsApi.updateMe({ logo: uploaded.data.data.url });
    },
    onSuccess: () => {
      refresh();
      toast.success("Logo updated");
    },
    onError: toastApiError("Couldn't upload the logo"),
  });

  return { school, saveColours, uploadLogo };
};
