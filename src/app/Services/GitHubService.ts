import { Injectable, computed, signal } from '@angular/core';
import { Repository } from '../Models';
import { Social } from '../Config';

type LoadState = 'Idle' | 'Loading' | 'Ready' | 'Error';

// si cambia la forma de Repository se sube la version para no leer cache viejo
const CacheKey = 's4tker.repos-v2';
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

  // se llama desde cada vista, si ya cargo no vuelve a pedir
  Load(Force = false): void {
    if (!Force && (this.Status() === 'Ready' || this.Status() === 'Loading')) return;

    const Cached = Force ? null : this.ReadCache();
    if (Cached) {
      this.Items.set(Cached);
      this.Status.set('Ready');
      return;
    }

    this.Status.set('Loading');
    fetch(`https://api.github.com/users/${this.User}/repos?per_page=100&sort=pushed&type=owner`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((Res) => {
        if (!Res.ok) throw new Error(`github ${Res.status}`);
        return Res.json() as Promise<RawRepo[]>;
      })
      .then((Raw) => {
        const List = Raw.filter((Repo) => !Repo.fork && !Repo.archived && !Repo.private).map(
          (Repo): Repository => ({
            Name: Repo.name,
            Description: Repo.description ?? '',
            Url: Repo.html_url,
            Homepage: Repo.homepage ?? '',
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
        this.WriteCache(List);
      })
      .catch(() => this.Status.set('Error'));
  }

  private ReadCache(): Repository[] | null {
    try {
      const Raw = sessionStorage.getItem(CacheKey);
      if (!Raw) return null;
      const Data = JSON.parse(Raw) as { At: number; List: Repository[] };
      return Date.now() - Data.At < CacheTime ? Data.List : null;
    } catch {
      return null;
    }
  }

  private WriteCache(List: readonly Repository[]): void {
    try {
      sessionStorage.setItem(CacheKey, JSON.stringify({ At: Date.now(), List }));
    } catch {
      // modo privado o storage lleno, da igual
    }
  }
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
  archived: boolean;
  private: boolean;
}
