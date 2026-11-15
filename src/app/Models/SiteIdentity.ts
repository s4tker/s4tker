export interface SiteIdentity {
  readonly User: string;
  readonly Host: string;
  readonly Role: string;
  readonly Focus: readonly string[];
  readonly Description: string;
  readonly SiteUrl: string;
}
