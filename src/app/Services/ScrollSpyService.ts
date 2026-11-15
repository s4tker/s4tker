import { DOCUMENT, DestroyRef, Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScrollSpyService {
  private readonly Document = inject(DOCUMENT);
  private Observer?: IntersectionObserver;

  // id de la seccion que esta en pantalla ahora mismo
  readonly ActiveId = signal<string>('');

  constructor() {
    inject(DestroyRef).onDestroy(() => this.Observer?.disconnect());
  }

  Watch(Ids: readonly string[]): void {
    const View = this.Document.defaultView;
    if (!View || !('IntersectionObserver' in View)) return;

    this.Observer?.disconnect();
    // franja fina a ~1/3 de la pantalla, la seccion que la cruza es la activa
    this.Observer = new IntersectionObserver(
      (Entries) => {
        for (const Entry of Entries) {
          if (Entry.isIntersecting) this.ActiveId.set(Entry.target.id);
        }
      },
      { rootMargin: '-30% 0px -65% 0px' },
    );

    for (const Id of Ids) {
      const Element = this.Document.getElementById(Id);
      if (Element) this.Observer.observe(Element);
    }
  }
}
