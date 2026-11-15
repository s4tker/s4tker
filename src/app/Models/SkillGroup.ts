export interface SkillGroup {
  readonly Name: string;
  readonly Icon: 'Server' | 'Layout' | 'Database' | 'Shield' | 'Wrench';
  readonly Items: readonly string[];
}
