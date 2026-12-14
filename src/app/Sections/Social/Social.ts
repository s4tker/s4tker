import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { GitHubService } from '../../Services';
import { Social, Ui } from '../../Config';
import { Localized, SocialNetwork } from '../../Models';
import { SocialCard } from '../../Shared/SocialCard/SocialCard';
import { SectionFrame } from '../../Shared/SectionFrame/SectionFrame';
import { Translate } from '../../Shared/Translate/Translate';

@Component({
  selector: 'app-social-section',
  imports: [SectionFrame, SocialCard, Translate],
  templateUrl: './Social.html',
  styleUrl: './Social.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialSection {
  protected readonly Links = Social;
  protected readonly Ui = Ui;
  // github grande con sus datos, linkedin ancho, el resto chicos
  protected readonly Sizes: Partial<Record<SocialNetwork, 'Large' | 'Wide'>> = {
    GitHub: 'Large',
    LinkedIn: 'Wide',
  };

  constructor() {
    // los seguidores de github se piden al entrar, no al pasar el cursor
    inject(GitHubService).LoadProfile();
  }

  // una linea corta donde hace falta explicar para que es
  protected readonly Blurbs: Partial<Record<SocialNetwork, Localized>> = {
    GitHub: { En: 'You can find my projects here.', Es: 'Aquí puedes encontrar mis proyectos.' },
    LinkedIn: { En: 'My professional profile.', Es: 'Mi perfil profesional.' },
  };
}
