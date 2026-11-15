export type SocialNetwork = 'GitHub' | 'LinkedIn' | 'Telegram' | 'X' | 'Instagram' | 'Email';

export interface SocialLink {
  readonly Network: SocialNetwork;
  readonly Handle: string;
  readonly Url: string;
}
