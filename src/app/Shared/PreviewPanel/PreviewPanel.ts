import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { LucideX } from '@lucide/angular';

let NextId = 0;
const OpenDelay = 250;
const CloseDelay = 180;

// panel de vista previa: en pc sale al pasar el cursor (popover), con click o en celular es modal
@Component({
  selector: 'app-preview-panel',
  imports: [LucideX],
  templateUrl: './PreviewPanel.html',
  styleUrl: './PreviewPanel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreviewPanel {
  readonly Label = input.required<string>();
  protected readonly TitleId = `preview-${NextId++}`;
  protected readonly IsOpen = signal(false);
  protected readonly IsHover = signal(false);

  private readonly Panel = viewChild.required<ElementRef<HTMLDialogElement>>('Panel');
  private readonly Injector = inject(Injector);
  private readonly CanHover =
    typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;
  private Timer: ReturnType<typeof setTimeout> | undefined;
  private readonly OnScroll = () => this.HoverClose();

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      clearTimeout(this.Timer);
      removeEventListener('scroll', this.OnScroll);
    });
  }

  // abre como modal, sirve para click, teclado y celular
  Show(): void {
    clearTimeout(this.Timer);
    const El = this.Panel().nativeElement;
    if (this.IsHover()) this.HideHover();
    if (El.open) return;
    El.showModal();
    this.IsOpen.set(true);
  }

  Close(): void {
    clearTimeout(this.Timer);
    if (this.IsHover()) this.HideHover();
    else this.Panel().nativeElement.close();
  }

  // cursor entra en la tarjeta o en el panel
  HoverIn(Anchor: HTMLElement): void {
    if (!this.CanHover) return;
    clearTimeout(this.Timer);
    const El = this.Panel().nativeElement;
    if (El.open || this.IsHover()) return;

    this.Timer = setTimeout(() => {
      this.IsHover.set(true);
      this.IsOpen.set(true);
      El.showPopover();
      addEventListener('scroll', this.OnScroll, { passive: true, once: true });
      // se ubica cuando el contenido ya esta pintado y se puede medir
      afterNextRender(() => this.Place(Anchor), { injector: this.Injector });
    }, OpenDelay);
  }

  HoverOut(): void {
    if (!this.CanHover) return;
    clearTimeout(this.Timer);
    this.Timer = setTimeout(() => this.HoverClose(), CloseDelay);
  }

  protected OnClosed(): void {
    this.IsOpen.set(false);
  }

  // click fuera de la hoja cierra el modal
  protected OnClick(Event: MouseEvent): void {
    if (!this.IsHover() && Event.target === this.Panel().nativeElement) this.Close();
  }

  private HoverClose(): void {
    if (this.IsHover()) this.HideHover();
  }

  private HideHover(): void {
    removeEventListener('scroll', this.OnScroll);
    const El = this.Panel().nativeElement;
    // la posicion flotante no debe quedar si despues se abre como modal
    El.style.removeProperty('top');
    El.style.removeProperty('left');
    try {
      El.hidePopover();
    } catch {
      // ya estaba cerrado
    }
    this.IsHover.set(false);
    this.IsOpen.set(false);
  }

  // a la derecha de la tarjeta si cabe, si no a la izquierda, y si no debajo
  private Place(Anchor: HTMLElement): void {
    const El = this.Panel().nativeElement;
    const Box = Anchor.getBoundingClientRect();
    const Gap = 12;
    const Edge = 16;
    const Width = El.offsetWidth;
    const Height = El.offsetHeight;
    const Vw = innerWidth;
    const Vh = innerHeight;

    let Left: number;
    let Top: number;
    if (Box.right + Gap + Width <= Vw - Edge) {
      Left = Box.right + Gap;
      Top = Box.top;
    } else if (Box.left - Gap - Width >= Edge) {
      Left = Box.left - Gap - Width;
      Top = Box.top;
    } else {
      Left = Box.left;
      Top = Box.bottom + Gap;
    }

    Left = Math.min(Math.max(Left, Edge), Vw - Width - Edge);
    Top = Math.min(Math.max(Top, Edge), Vh - Height - Edge);
    El.style.left = `${Left}px`;
    El.style.top = `${Top}px`;
  }
}
