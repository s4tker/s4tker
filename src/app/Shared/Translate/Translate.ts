import { Pipe, PipeTransform, inject } from '@angular/core';
import { Translatable } from '../../Models';
import { LanguageService } from '../../Services';

// {{ texto | T }}: devuelve el texto en el idioma actual
// impuro para que se vuelva a pintar al cambiar de idioma
@Pipe({ name: 'T', pure: false })
export class Translate implements PipeTransform {
  private readonly Language = inject(LanguageService);

  transform(Text: Translatable): string {
    return this.Language.T(Text);
  }
}
