export type SocialNetwork =
  'GitHub' | 'LinkedIn' | 'Telegram' | 'X' | 'Instagram' | 'TikTok' | 'Reddit' | 'Email';

export interface SocialLink {
  readonly Network: SocialNetwork;
  readonly Handle: string;
  readonly Url: string;
  // seguidores a mano para las redes sin api publica; github se lee solo
  readonly Followers?: number;
}
