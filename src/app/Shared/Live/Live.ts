import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

// cada vista entra con su propio estilo (ver Global.scss)
export type LiveStyle = '' | 'Rise' | 'Unfold' | 'Flip' | 'Zoom' | 'Swing';

// un solo observer para todo; lo que entra junto aparece escalonado
const Step = 110;
let Observer: IntersectionObserver | null = null;

function Watch(El: HTMLElement): void {
  if (typeof IntersectionObserver === 'undefined') {
    El.classList.add('IsShown');
    return;
  }
  Observer ??= new IntersectionObserver(
    (Entries) => {
      let Order = 0;
      for (const Entry of Entries) {
        if (!Entry.isIntersecting) continue;
        const Target = Entry.target as HTMLElement;
        Target.style.setProperty('--RevealDelay', `${Math.min(Order++, 8) * Step}ms`);
        Target.classList.add('IsShown');
        Observer?.unobserve(Target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  Observer.observe(El);
}

// aparece con una animacion suave cuando entra en pantalla
@Directive({
  selector: '[appLive]',
  host: { '[attr.data-enter]': 'appLive() || "Rise"' },
})
export class Live {
  readonly appLive = input<LiveStyle>('');
  private readonly Host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const El = this.Host.nativeElement;
    afterNextRender(() => Watch(El));
    inject(DestroyRef).onDestroy(() => Observer?.unobserve(El));
  }
}
