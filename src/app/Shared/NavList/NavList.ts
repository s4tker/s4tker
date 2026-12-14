import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  output,
} from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideAtSign,
  LucideBriefcase,
  LucideChevronRight,
  LucideCodeXml,
  LucideDynamicIcon,
  LucideFolderGit2,
  LucideHouse,
  LucideIcon,
} from '@lucide/angular';
import { NavIcon, NavItem } from '../../Models';
import { Translate } from '../Translate/Translate';

@Component({
  selector: 'app-nav-list',
  imports: [RouterLink, RouterLinkActive, LucideDynamicIcon, LucideChevronRight, Translate],
  templateUrl: './NavList.html',
  styleUrl: './NavList.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavList {
  readonly Items = input.required<readonly NavItem[]>();
  // version del drawer: numerada, mas grande y con entrada escalonada
  readonly Numbered = input(false);
  // version de la barra superior: en fila, sin iconos y con subrayado en el activo
  readonly Horizontal = input(false);
  readonly Navigate = output<string>();

  protected readonly Icons: Record<NavIcon, LucideIcon> = {
    Home: LucideHouse,
    Briefcase: LucideBriefcase,
    Code: LucideCodeXml,
    Folder: LucideFolderGit2,
    AtSign: LucideAtSign,
  };

  private readonly Host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    const Nav = inject(Router);
    const Destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (!this.Horizontal()) return;
      const Host = this.Host.nativeElement;
      // la primera vez se ubica sin animar
      this.MoveLine(null, false);
      const Resize = new ResizeObserver(() => this.MoveLine(null, false));
      Resize.observe(Host);
      const Sub = Nav.events.subscribe((Event) => {
        if (Event instanceof NavigationEnd) requestAnimationFrame(() => this.MoveLine(null, true));
      });
      // la capsula y la linea siguen al cursor y vuelven al activo al salir
      const OnOver = (Event: PointerEvent) => {
        const Link = (Event.target as Element).closest<HTMLElement>('.NavLink');
        if (Link) this.MoveLine(Link, true);
      };
      const OnLeave = () => this.MoveLine(null, true);
      Host.addEventListener('pointerover', OnOver);
      Host.addEventListener('pointerleave', OnLeave);
      Destroy.onDestroy(() => {
        Resize.disconnect();
        Sub.unsubscribe();
        Host.removeEventListener('pointerover', OnOver);
        Host.removeEventListener('pointerleave', OnLeave);
      });
    });
  }

  // la linea viaja hasta el link; el borde que va adelante sale primero y el de atras
  // lo sigue, asi se estira en el camino. la capsula de fondo solo va con el cursor
  private MoveLine(Hovered: HTMLElement | null, Animate: boolean): void {
    const Host = this.Host.nativeElement;
    const Target = Hovered ?? Host.querySelector<HTMLElement>('.NavLink.IsActive');
    const Line = Host.querySelector<HTMLElement>('.Line');
    const Pill = Host.querySelector<HTMLElement>('.Pill');
    if (!Line || !Pill) return;

    if (Pill) {
      if (Hovered) {
        const WasHidden = Pill.style.opacity !== '1';
        Pill.classList.toggle('IsStill', WasHidden);
        Pill.style.left = `${Hovered.offsetLeft}px`;
        Pill.style.width = `${Hovered.offsetWidth}px`;
        Pill.style.opacity = '1';
      } else {
        Pill.style.opacity = '0';
      }
    }

    if (!Target) {
      Line.style.opacity = '0';
      return;
    }
    const Width = Hovered && !Hovered.classList.contains('IsActive') ? 12 : 20;
    const Left = Target.offsetLeft + Target.offsetWidth / 2 - Width / 2;
    const Right = Host.clientWidth - Left - Width;
    const Old = parseFloat(Line.style.left || 'NaN');
    Line.classList.toggle('IsStill', !Animate || Number.isNaN(Old));
    Line.classList.toggle('ToRight', Left > Old);
    Line.classList.toggle('ToLeft', Left < Old);
    Line.classList.toggle('IsPeek', Width < 20);
    Line.style.left = `${Left}px`;
    Line.style.right = `${Right}px`;
    Line.style.opacity = '1';
  }
}
