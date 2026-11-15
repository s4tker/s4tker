import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LucideAward, LucideGraduationCap } from '@lucide/angular';
import { Certifications, Education } from '../../Config';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-certifications-section',
  imports: [SectionFrame, LucideAward, LucideGraduationCap],
  templateUrl: './Certifications.html',
  styleUrl: './Certifications.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CertificationsSection {
  protected readonly Education = Education;
  protected readonly Certifications = Certifications;
}
