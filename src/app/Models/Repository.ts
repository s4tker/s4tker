// lo minimo que se usa de la api de github
export interface Repository {
  readonly Name: string;
  readonly Description: string;
  readonly Url: string;
  readonly Homepage: string;
  readonly Language: string;
  readonly Stars: number;
  readonly Forks: number;
  readonly Topics: readonly string[];
  readonly UpdatedAt: string;
  readonly CreatedAt: string;
}
