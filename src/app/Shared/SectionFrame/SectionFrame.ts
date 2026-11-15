import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-section-frame',
  templateUrl: './SectionFrame.html',
  styleUrl: './SectionFrame.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SectionFrame {
  readonly SectionId = input.required<string>();
  readonly Title = input.required<string>();
  readonly Lede = input<string>('');
  protected readonly HeadingId = computed(() => `${this.SectionId()}-title`);
}
