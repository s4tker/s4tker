import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { LucideArrowLeft, LucideArrowRight } from '@lucide/angular';
import { filter, map } from 'rxjs';
import { Navigation, Ui } from '../../Config';
import { LanguageService, PageIndex } from '../../Services';
import { Translate } from '../Translate/Translate';

// flechas fijas a la derecha para pasar a la vista anterior o siguiente
@Component({
  selector: 'app-page-arrows',
  imports: [RouterLink, LucideArrowLeft, LucideArrowRight, Translate],
  templateUrl: './PageArrows.html',
  styleUrl: './PageArrows.scss',
  host: { '(document:keydown)': 'OnKey($event)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageArrows {
  private readonly Router = inject(Router);
  protected readonly Language = inject(LanguageService);
  protected readonly Ui = Ui;
  protected readonly Items = Navigation;

  private readonly Path = toSignal(
    this.Router.events.pipe(
      filter((Event) => Event instanceof NavigationEnd),
      map(() => this.CurrentPath()),
    ),
    { initialValue: this.CurrentPath() },
  );

  protected readonly Index = computed(() => Math.max(0, PageIndex(this.Path())));
  protected readonly Prev = computed(() => Navigation[this.Index() - 1] ?? null);
  protected readonly Next = computed(() => Navigation[this.Index() + 1] ?? null);

  private CurrentPath(): string {
    return this.Router.parseUrl(this.Router.url).root.children['primary']?.segments[0]?.path ?? '';
  }

  // flechas del teclado, salvo que haya un panel abierto o se este escribiendo
  protected OnKey(Event: KeyboardEvent): void {
    if (Event.altKey || Event.ctrlKey || Event.metaKey || Event.shiftKey) return;
    const Target = Event.target;
    if (Target instanceof Element && Target.closest('input, textarea, select, [contenteditable], dialog')) return;
    if (document.querySelector('dialog[open]')) return;
    const Go = Event.key === 'ArrowRight' ? this.Next() : Event.key === 'ArrowLeft' ? this.Prev() : null;
    if (!Go) return;
    Event.preventDefault();
    this.Router.navigate(['/', Go.Path]);
  }
}
