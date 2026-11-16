import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LucideMail } from '@lucide/angular';
import { SocialNetwork } from '../../Models';
import { BrandPaths } from './BrandPaths';

// lucide no trae logos de marcas, asi que van con svg propio; email si usa lucide
@Component({
  selector: 'app-brand-icon',
  imports: [LucideMail],
  template: `
    @if (Path(); as D) {
      <svg
        viewBox="0 0 24 24"
        [attr.width]="Size()"
        [attr.height]="Size()"
        fill="currentColor"
        aria-hidden="true"
      >
        <path [attr.d]="D" />
      </svg>
    } @else {
      <svg lucideMail [size]="Size()" [strokeWidth]="1.75" aria-hidden="true"></svg>
    }
  `,
  styles: ':host { display: inline-flex; }',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrandIcon {
  readonly Network = input.required<SocialNetwork>();
  readonly Size = input(18);
  protected readonly Path = computed(() => BrandPaths[this.Network()]);
}
