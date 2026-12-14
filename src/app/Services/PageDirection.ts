import { ViewTransitionInfo } from '@angular/router';
import { Navigation } from '../Config';

// posicion de una ruta dentro del menu, -1 si no esta
export function PageIndex(Path: string | undefined): number {
  return Navigation.findIndex((Item) => Item.Path === (Path ?? ''));
}

// marca en el html hacia donde va la vista, asi el css la desliza para ese lado
export function MarkDirection({ transition, from, to }: ViewTransitionInfo): void {
  const From = PageIndex(from.firstChild?.routeConfig?.path);
  const To = PageIndex(to.firstChild?.routeConfig?.path);
  const Root = document.documentElement;
  Root.classList.remove('IsForward', 'IsBackward');
  // mientras entra la vista nueva, su contenido aparece en cascada (ver Global.scss)
  Root.classList.add('IsEntering');
  transition.finished.finally(() => Root.classList.remove('IsEntering'));
  if (From < 0 || To < 0 || From === To) return;
  Root.classList.add(To > From ? 'IsForward' : 'IsBackward');
  transition.finished.finally(() => Root.classList.remove('IsForward', 'IsBackward'));
}
