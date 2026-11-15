import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Site } from '../../Config';

@Component({
  selector: 'app-footer',
  templateUrl: './Footer.html',
  styleUrl: './Footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly Site = Site;
  protected readonly Updated = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(
    new Date(),
  );
}
