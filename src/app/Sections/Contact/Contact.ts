import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-contact-section',
  imports: [SectionFrame],
  templateUrl: './Contact.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection {}
