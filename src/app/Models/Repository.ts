// lo minimo que se usa de la api de github
export interface Repository {
  readonly Name: string;
  readonly Description: string;
  readonly Url: string;
  readonly Homepage: string;
  // sitio publicado: homepage del repo o github pages si esta activo
  readonly SiteUrl: string;
  readonly Language: string;
  readonly Stars: number;
  readonly Forks: number;
  readonly Topics: readonly string[];
  readonly UpdatedAt: string;
  readonly CreatedAt: string;
}

// porcentaje de cada lenguaje dentro de un repo
export interface LanguageShare {
  readonly Name: string;
  readonly Percent: number;
}

export interface GitHubProfile {
  readonly Repos: number;
  readonly Followers: number;
  readonly Following: number;
  readonly Bio: string;
}
