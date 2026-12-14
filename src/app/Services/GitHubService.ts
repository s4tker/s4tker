import { Injectable, computed, signal } from '@angular/core';
import { GitHubProfile, LanguageShare, Repository } from '../Models';
import { Social } from '../Config';

type LoadState = 'Idle' | 'Loading' | 'Ready' | 'Error';

// si cambia la forma de Repository se sube la version para no leer cache viejo
const CachePrefix = 's4tker.gh-v4:';
// la api sin token deja 60 pedidos por hora, con esto se guarda 30 min
const CacheTime = 30 * 60 * 1000;

@Injectable({ providedIn: 'root' })
export class GitHubService {
  readonly User = Social.find((Link) => Link.Network === 'GitHub')?.Handle ?? 's4tker';

  private readonly Items = signal<readonly Repository[]>([]);
  private readonly Status = signal<LoadState>('Idle');

  readonly Repos = this.Items.asReadonly();
  readonly State = this.Status.asReadonly();
  readonly IsLoading = computed(() => this.Status() === 'Loading' || this.Status() === 'Idle');

  private readonly LangMap = signal<Readonly<Record<string, readonly LanguageShare[]>>>({});
  private readonly ProfileData = signal<GitHubProfile | null>(null);
  readonly Languages = this.LangMap.asReadonly();
  readonly Profile = this.ProfileData.asReadonly();
  private readonly Pending = new Set<string>();

  // lenguajes de un repo con su porcentaje, se pide solo cuando se abre el panel
  LoadLanguages(Name: string): void {
    if (this.LangMap()[Name] || this.Pending.has(Name)) return;
    const Key = `langs:${Name}`;
    const Cached = this.ReadCache<LanguageShare[]>(Key);
    if (Cached) {
      this.LangMap.update((Map) => ({ ...Map, [Name]: Cached }));
      return;
    }
    this.Pending.add(Name);
    this.Get<Record<string, number>>(`repos/${this.User}/${Name}/languages`)
      .then((Bytes) => {
        const Total = Object.values(Bytes).reduce((Sum, Value) => Sum + Value, 0) || 1;
        const List = Object.entries(Bytes)
          .map(([Lang, Value]) => ({ Name: Lang, Percent: (Value / Total) * 100 }))
          .sort((A, B) => B.Percent - A.Percent);
        this.LangMap.update((Map) => ({ ...Map, [Name]: List }));
        this.WriteCache(Key, List);
      })
      .catch(() => this.LangMap.update((Map) => ({ ...Map, [Name]: [] })))
      .finally(() => this.Pending.delete(Name));
  }

  // datos del perfil para la vista previa de github en social
  LoadProfile(): void {
    if (this.ProfileData() || this.Pending.has('profile')) return;
    const Cached = this.ReadCache<GitHubProfile>('profile');
    if (Cached) {
      this.ProfileData.set(Cached);
      return;
    }
    this.Pending.add('profile');
    this.Get<RawUser>(`users/${this.User}`)
      .then((Raw) => {
        const Data: GitHubProfile = {
          Repos: Raw.public_repos,
          Followers: Raw.followers,
          Following: Raw.following,
          Bio: Raw.bio ?? '',
        };
        this.ProfileData.set(Data);
        this.WriteCache('profile', Data);
      })
      .catch(() => {})
      .finally(() => this.Pending.delete('profile'));
  }

  // se llama desde cada vista, si ya cargo no vuelve a pedir
  Load(Force = false): void {
    if (!Force && (this.Status() === 'Ready' || this.Status() === 'Loading')) return;

    const Cached = Force ? null : this.ReadCache<Repository[]>('repos');
    if (Cached) {
      this.Items.set(Cached);
      this.Status.set('Ready');
      return;
    }

    this.Status.set('Loading');
    this.Get<RawRepo[]>(`users/${this.User}/repos?per_page=100&sort=pushed&type=owner`)
      .then((Raw) => {
        const List = Raw.filter((Repo) => !Repo.fork && !Repo.archived && !Repo.private).map(
          (Repo): Repository => ({
            Name: Repo.name,
            Description: Repo.description ?? '',
            Url: Repo.html_url,
            Homepage: Repo.homepage ?? '',
            SiteUrl: Repo.homepage || (Repo.has_pages ? this.PagesUrl(Repo.name) : ''),
            Language: Repo.language ?? '',
            Stars: Repo.stargazers_count,
            Forks: Repo.forks_count,
            Topics: Repo.topics ?? [],
            UpdatedAt: Repo.pushed_at,
            CreatedAt: Repo.created_at,
          }),
        );
        this.Items.set(List);
        this.Status.set('Ready');
        this.WriteCache('repos', List);
      })
      .catch(() => this.Status.set('Error'));
  }

  // user.github.io es la raiz, el resto va en /nombre/
  private PagesUrl(Name: string): string {
    const Root = `${this.User.toLowerCase()}.github.io`;
    return Name.toLowerCase() === Root ? `https://${Root}/` : `https://${Root}/${Name}/`;
  }

  private Get<T>(Path: string): Promise<T> {
    return fetch(`https://api.github.com/${Path}`, {
      headers: { Accept: 'application/vnd.github+json' },
    }).then((Res) => {
      if (!Res.ok) throw new Error(`github ${Res.status}`);
      return Res.json() as Promise<T>;
    });
  }

  private ReadCache<T>(Key: string): T | null {
    try {
      const Raw = sessionStorage.getItem(`${CachePrefix}${Key}`);
      if (!Raw) return null;
      const Data = JSON.parse(Raw) as { At: number; Value: T };
      return Date.now() - Data.At < CacheTime ? Data.Value : null;
    } catch {
      return null;
    }
  }

  private WriteCache(Key: string, Value: unknown): void {
    try {
      sessionStorage.setItem(`${CachePrefix}${Key}`, JSON.stringify({ At: Date.now(), Value }));
    } catch {
      // modo privado o storage lleno, da igual
    }
  }
}

interface RawUser {
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
}

interface RawRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  pushed_at: string;
  created_at: string;
  fork: boolean;
  has_pages: boolean;
  archived: boolean;
  private: boolean;
}
