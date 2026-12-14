import { Localized } from './Localized';

export interface SiteIdentity {
  readonly User: string;
  readonly Host: string;
  readonly Role: Localized;
  readonly Focus: readonly Localized[];
  readonly Description: Localized;
  readonly SiteUrl: string;
}
