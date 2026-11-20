import { z } from "zod";

import { BRAND_COLOUR_PATTERN, readableBrandColour } from "@/lib/school-identity";

const brandColour = z
  .string()
  .trim()
  .toLowerCase()
  .refine((value) => value === "" || BRAND_COLOUR_PATTERN.test(value), "Use a colour in the form #rrggbb")
  .refine(
    (value) => value === "" || !BRAND_COLOUR_PATTERN.test(value) || readableBrandColour(value) !== null,
    "White text would be hard to read on this colour; choose a darker one",
  );

/** Empty means "use the LogosClass colour". */
export const schoolBrandingSchema = z.object({
  brandPrimaryColor: brandColour,
  brandSecondaryColor: brandColour,
});
export type SchoolBrandingForm = z.infer<typeof schoolBrandingSchema>;
