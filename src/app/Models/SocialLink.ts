export type SocialNetwork =
  'GitHub' | 'LinkedIn' | 'Telegram' | 'X' | 'Instagram' | 'TikTok' | 'Email';

export interface SocialLink {
  readonly Network: SocialNetwork;
  readonly Handle: string;
  readonly Url: string;
}
