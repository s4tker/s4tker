import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Site } from '../../Config';

@Component({
  selector: 'app-home-section',
  templateUrl: './Home.html',
  styleUrl: './Home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeSection {
  protected readonly Site = Site;
}
