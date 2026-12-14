import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Skills, Ui } from '../../Config';
import { Translatable } from '../../Models';
import { Live } from '../../Shared/Live/Live';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';
import { TechIcon } from '../../Shared/TechIcon/TechIcon';
import { TechLogos } from '../../Shared/TechIcon/TechPaths';
import { Translate } from '../../Shared/Translate/Translate';

@Component({
  selector: 'app-skills-section',
  imports: [Live, SectionFrame, TechIcon, Translate],
  templateUrl: './Skills.html',
  styleUrl: './Skills.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsSection {
  protected readonly Groups = Skills;
  protected readonly Ui = Ui;

  // las practicas (rate limiting, autenticacion...) no tienen logo
  protected HasLogo(Item: Translatable): boolean {
    return typeof Item === 'string' && Item in TechLogos;
  }
}
