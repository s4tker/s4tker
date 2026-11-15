import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Social } from '../../Config';
import { BrandIcon } from '../../Shared/BrandIcon/BrandIcon';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';

@Component({
  selector: 'app-contact-section',
  imports: [SectionFrame, BrandIcon],
  templateUrl: './Contact.html',
  styleUrl: './Contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection {
  protected readonly Email = Social.find((Link) => Link.Network === 'Email');
  protected readonly Networks = Social.filter((Link) => Link.Network !== 'Email');
}
