import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LucideMoon, LucideSun } from '@lucide/angular';
import { ThemeService } from '../../Services';

@Component({
  selector: 'app-theme-toggle',
  imports: [LucideMoon, LucideSun],
  templateUrl: './ThemeToggle.html',
  styleUrl: './ThemeToggle.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggle {
  protected readonly Theme = inject(ThemeService);
  protected readonly IsDark = computed(() => this.Theme.Current() === 'Dark');
}
