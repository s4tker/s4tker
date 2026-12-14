import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Site, Ui } from '../../Config';
import { Translate } from '../../Shared/Translate/Translate';

@Component({
  selector: 'app-footer',
  imports: [Translate],
  templateUrl: './Footer.html',
  styleUrl: './Footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly Site = Site;
  protected readonly Ui = Ui;
  protected readonly Year = new Date().getFullYear();
}
