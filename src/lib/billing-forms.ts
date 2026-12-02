import { majorToMinor, minorToMajorInput } from "@/lib/money";
import type { IssueInvoiceForm, PlanForm } from "@/schemas/billing";
import type { BillingBasis, IssueInvoiceInput, Plan, PlanInput } from "@/types/billing";

/** Form values are typed text; the schema has already checked every amount parses. */
const minorOf = (major: string): number => majorToMinor(major) ?? 0;

export const EMPTY_PLAN_FORM: PlanForm = {
  code: "",
  name: "",
  pricePerStudent: "",
  creditPrice: "",
  includedCredits: "0",
  features: [],
  bands: [{ maxDays: "", price: "" }],
  isActive: true,
};

export const planToForm = (plan: Plan): PlanForm => ({
  code: plan.code,
  name: plan.name,
  pricePerStudent: minorToMajorInput(plan.pricePerStudentMinor),
  creditPrice: minorToMajorInput(plan.creditPriceMinor),
  includedCredits: String(plan.includedCredits),
  features: plan.features,
  bands: plan.lengthBands.map((band) => ({
    maxDays: band.maxDays === null ? "" : String(band.maxDays),
    price: minorToMajorInput(band.priceMinor),
  })),
  isActive: plan.isActive,
});

export const planInputOf = (form: PlanForm): PlanInput => ({
  code: form.code,
  name: form.name,
  pricePerStudentMinor: minorOf(form.pricePerStudent),
  creditPriceMinor: minorOf(form.creditPrice),
  includedCredits: Number(form.includedCredits),
  features: form.features,
  lengthBands: form.bands.map((band) => ({
    ...(band.maxDays !== "" && { maxDays: Number(band.maxDays) }),
    priceMinor: minorOf(band.price),
  })),
  isActive: form.isActive,
});

/** End of the chosen day in the browser's time zone, so "due 1 March" means all of 1 March. */
const endOfDay = (date: string): string => new Date(`${date}T23:59:59`).toISOString();

export const issueInputOf = (form: IssueInvoiceForm, basis: BillingBasis): IssueInvoiceInput =>
  basis === "PER_ENROLMENT"
    ? {
        dueAt: endOfDay(form.dueAt),
        enrolments: form.enrolments.map((row) => ({ lengthDays: Number(row.lengthDays), learners: Number(row.learners) })),
      }
    : {
        dueAt: endOfDay(form.dueAt),
        ...(form.studentCount !== "" && { studentCount: Number(form.studentCount) }),
      };
