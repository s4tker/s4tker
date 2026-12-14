import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { LucideMoon, LucideSun } from '@lucide/angular';
import { Ui } from '../../Config';
import { ThemeService } from '../../Services';
import { Translate } from '../Translate/Translate';

@Component({
  selector: 'app-theme-toggle',
  imports: [LucideMoon, LucideSun, Translate],
  templateUrl: './ThemeToggle.html',
  styleUrl: './ThemeToggle.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggle {
  protected readonly Theme = inject(ThemeService);
  protected readonly Ui = Ui;
  protected readonly IsDark = computed(() => this.Theme.Current() === 'Dark');

  // el cambio de tema crece en circulo desde el centro del boton
  protected OnToggle(Event: MouseEvent): void {
    const Box = (Event.currentTarget as HTMLElement).getBoundingClientRect();
    this.Theme.Toggle({ X: Box.left + Box.width / 2, Y: Box.top + Box.height / 2 });
  }
}
