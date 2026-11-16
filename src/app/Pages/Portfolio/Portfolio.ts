import { AfterViewInit, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Navigation } from '../../Config';
import { ScrollSpyService } from '../../Services';
import { CertificationsSection } from '../../Sections/Certifications/Certifications';
import { ContactSection } from '../../Sections/Contact/Contact';
import { ExperienceSection } from '../../Sections/Experience/Experience';
import { HomeSection } from '../../Sections/Home/Home';
import { ProjectsSection } from '../../Sections/Projects/Projects';
import { SkillsSection } from '../../Sections/Skills/Skills';

@Component({
  selector: 'app-portfolio-page',
  imports: [
    HomeSection,
    ExperienceSection,
    SkillsSection,
    ProjectsSection,
    CertificationsSection,
    ContactSection,
  ],
  templateUrl: './Portfolio.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PortfolioPage implements AfterViewInit {
  private readonly Spy = inject(ScrollSpyService);

  ngAfterViewInit(): void {
    this.Spy.Watch(Navigation.map((Item) => Item.Id));
  }
}
