export interface Certification {
  readonly Name: string;
  readonly Issuer: string;
  // yyyy-mm
  readonly Date: string;
  readonly Url?: string;
}

export interface EducationEntry {
  readonly Program: string;
  readonly Institution?: string;
  readonly Status: string;
}
