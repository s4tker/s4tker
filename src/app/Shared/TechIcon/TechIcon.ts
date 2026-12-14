import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TechLogos } from './TechPaths';

// logo de una tecnologia con su color; si no hay logo no pinta nada
@Component({
  selector: 'app-tech-icon',
  template: `
    @if (Logo(); as L) {
      <svg
        viewBox="0 0 24 24"
        [attr.width]="Size()"
        [attr.height]="Size()"
        fill="currentColor"
        aria-hidden="true"
      >
        <path [attr.d]="L.Path" />
      </svg>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      // tono legible del color de la marca en claro y oscuro
      color: color-mix(in srgb, var(--Tech, var(--Ink)) 85%, var(--Ink));
    }
  `,
  host: { '[style.--Tech]': 'Logo()?.Color ?? null' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechIcon {
  readonly Name = input.required<string>();
  readonly Size = input(20);
  protected readonly Logo = computed(() => TechLogos[this.Name()]);
}
