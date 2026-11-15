import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-certifications-section',
  imports: [SectionFrame],
  templateUrl: './Certifications.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CertificationsSection {}
