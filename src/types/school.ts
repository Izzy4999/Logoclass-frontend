/** What a sign-in page may know about a school (GET /schools/...). Colours are already checked for contrast by the server. */
export interface PublicSchool {
  name: string;
  slug: string;
  logoUrl: string | null;
  primaryColor: string | null;
  secondaryColor: string | null;
}

export interface AdmissionLoginDto {
  school: string;
  admissionNumber: string;
  password: string;
}
