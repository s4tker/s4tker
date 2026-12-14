import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { Translatable } from '../Models';
import { LanguageService } from './LanguageService';

// el titulo de cada ruta va en data.Title con los dos idiomas
@Injectable()
export class LocalizedTitleStrategy extends TitleStrategy {
  private readonly Language = inject(LanguageService);

  override updateTitle(Snapshot: RouterStateSnapshot): void {
    let Route: ActivatedRouteSnapshot | null = Snapshot.root;
    let Title: Translatable | undefined;
    while (Route) {
      Title = (Route.data['Title'] as Translatable | undefined) ?? Title;
      Route = Route.firstChild;
    }
    if (Title) this.Language.RouteTitle.set(Title);
  }
}
