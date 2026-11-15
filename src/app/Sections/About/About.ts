import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-about-section',
  imports: [SectionFrame],
  templateUrl: './About.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSection {}
