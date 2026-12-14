import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideX } from '@lucide/angular';
import { Experience, Navigation, Site, Social, Ui } from '../../Config';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { NavList } from '../../Shared/NavList/NavList';
import { Prompt } from '../../Shared/Prompt/Prompt';
import { LanguageToggle } from '../../Shared/LanguageToggle/LanguageToggle';
import { ThemeToggle } from '../../Shared/ThemeToggle/ThemeToggle';
import { Translate } from '../../Shared/Translate/Translate';

@Component({
  selector: 'app-top-bar',
  imports: [
    RouterLink,
    NavList,
    Prompt,
    ThemeToggle,
    LanguageToggle,
    BrandIcon,
    Translate,
    LucideX,
  ],
  templateUrl: './TopBar.html',
  styleUrl: './TopBar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopBar {
  protected readonly Items = Navigation;
  protected readonly Site = Site;
  protected readonly Ui = Ui;
  protected readonly Social = Social;
  protected readonly Current = Experience.find((Entry) => Entry.Status === 'active');
  protected readonly IsOpen = signal(false);
  // mientras corre la animacion de salida el dialog sigue abierto
  protected readonly IsClosing = signal(false);

  // dialog nativo: ya trae foco atrapado, esc y fondo inerte
  private readonly Drawer = viewChild.required<ElementRef<HTMLDialogElement>>('Drawer');

  Open(): void {
    this.IsClosing.set(false);
    this.Drawer().nativeElement.showModal();
    this.IsOpen.set(true);
  }

  Close(): void {
    if (!this.Drawer().nativeElement.open || this.IsClosing()) return;
    this.IsClosing.set(true);
  }

  // esc tambien pasa por la animacion de salida
  protected OnCancel(Event: Event): void {
    Event.preventDefault();
    this.Close();
  }

  // cuando termina de salir recien se cierra de verdad
  protected OnAnimationEnd(Event: AnimationEvent): void {
    if (this.IsClosing() && Event.target === this.Drawer().nativeElement) {
      this.Drawer().nativeElement.close();
    }
  }

  protected OnClosed(): void {
    this.IsClosing.set(false);
    this.IsOpen.set(false);
  }

  // click en el backdrop cierra
  protected OnDrawerClick(Event: MouseEvent): void {
    if (Event.target === this.Drawer().nativeElement) this.Close();
  }
}
