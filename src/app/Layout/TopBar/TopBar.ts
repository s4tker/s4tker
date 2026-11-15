import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { LucideMenu, LucideX } from '@lucide/angular';
import { Navigation } from '../../Config';
import { ScrollSpyService } from '../../Services';
import { NavList } from '../../Shared/NavList/NavList';
import { Prompt } from '../../Shared/Prompt/Prompt';
import { ThemeToggle } from '../../Shared/ThemeToggle/ThemeToggle';

@Component({
  selector: 'app-top-bar',
  imports: [NavList, Prompt, ThemeToggle, LucideMenu, LucideX],
  templateUrl: './TopBar.html',
  styleUrl: './TopBar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopBar {
  protected readonly Items = Navigation;
  protected readonly Spy = inject(ScrollSpyService);
  protected readonly IsOpen = signal(false);

  // dialog nativo: ya trae foco atrapado, esc y fondo inerte
  private readonly Drawer = viewChild.required<ElementRef<HTMLDialogElement>>('Drawer');

  Open(): void {
    this.Drawer().nativeElement.showModal();
    this.IsOpen.set(true);
  }

  Close(): void {
    this.Drawer().nativeElement.close();
  }

  // se dispara tambien con esc, asi el estado no se desincroniza
  OnClosed(): void {
    this.IsOpen.set(false);
  }

  // click en el backdrop cierra
  OnDrawerClick(Event: MouseEvent): void {
    if (Event.target === this.Drawer().nativeElement) this.Close();
  }
}
