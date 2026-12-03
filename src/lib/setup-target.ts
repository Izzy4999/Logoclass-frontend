/** Whose school the setup and import screens act on: the signed-in school, or one platform staff picked. */
export interface SetupTarget {
  /** Null for the signed-in user's own school. */
  tenantId: string | null;
}

export const OWN_SCHOOL: SetupTarget = { tenantId: null };
export const SETUP_ROUTE = "/setup";

const platformSchool = (tenantId: string): string => `/platform/schools/${tenantId}`;

export const importsPath = ({ tenantId }: SetupTarget, kind: string, suffix = ""): string =>
  `${tenantId ? platformSchool(tenantId) : ""}/imports/${kind}${suffix}`;

export const quickSetupPaths = ({ tenantId }: SetupTarget): { defaults: string; run: string } =>
  tenantId
    ? { defaults: `${platformSchool(tenantId)}/setup/defaults`, run: `${platformSchool(tenantId)}/setup` }
    : { defaults: "/academic-setup/quick-setup/defaults", run: "/academic-setup/quick-setup" };
