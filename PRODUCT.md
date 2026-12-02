# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

All roles carry equal weight (confirmed 2026-11-20):

- **School admins and bursars** — set up academic structure, classes, enrolments, users, roles, fees; review payments and action logs.
- **Teachers** — lessons, live classes, attendance, assignments, quizzes, exams, announcements, timetable.
- **Students** — follow lessons, join live classes, submit assignments, take quizzes and monitored exams.
- **Parents** — see their children's attendance, results and fees; pay fees.
- **Logoclass super-admin** — manages schools (tenants), feature toggles, platform users and analytics.

## Product Purpose

A multi-school learning and school-management platform: one place for teaching (lessons, live classes, assessment) and running the school (structure, enrolment, attendance, fees, communication). Success is a school running its term on Logoclass without side spreadsheets or WhatsApp groups.

## Positioning

Serves every institution type in one product — nursery to secondary, university/polytechnic, and cohort-based academies — through a configurable academic structure and per-school labels (Subject/Course, Term/Semester, Class/Cohort). AI class recordings (summaries, study packs, lesson Q&A) are the planned differentiator. See `../docs/product-plan.md`.

## Operating Context

- Nigerian schools; currency is Naira (₦); payments via Paystack.
- Used across low-end Android phones, slow or metered data, shared school computers (older browsers, small screens, projectors) and modern laptops.
- Roles reach different route sets; features can be switched off per school by the super-admin.

## Capabilities and Constraints

- Stack: Vite + React 19 + TypeScript, Tailwind CSS v3, Radix primitives, framer-motion, React Query, Zustand, React Hook Form + Zod, Recharts, FullCalendar, LiveKit.
- Pages are lazy-loaded per route; keep per-route JS and effects light for metered data.
- Dashboard and analytics charts currently read placeholder data from `src/lib/analyticsData.ts`, not the API. Do not present these numbers as real.

## Brand Commitments

- Name **LogosClass** and the existing logo mark (open book with a rising spark, `src/components/Logo.tsx`) are binding.
- Colours, typography and other visual identity are free to change.

## Evidence on Hand

- No real customer testimonials, school counts, or usage statistics exist. The login page's "10K+ students / 500+ schools / 99.9% uptime" are not evidenced and must not be shown as fact.

## Product Principles

1. Every role finishes its daily job fast; no role is an afterthought.
2. Works on a budget phone on slow data as well as on a laptop.
3. Truthful data only: empty states over invented numbers.
4. One school's labels and structure shape the words the UI uses.

## Accessibility & Inclusion

- WCAG 2.2 AA; keyboard operable; visible focus; respects reduced motion.
- Legible on projectors and small, low-quality screens: strong contrast, no thin type at small sizes.
