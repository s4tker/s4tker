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

  // una linea corta de que hay en cada red
  protected readonly Blurbs: Record<SocialNetwork, Localized> = {
    GitHub: {
      En: 'Code, side projects and open source.',
      Es: 'Código, proyectos personales y open source.',
    },
    LinkedIn: {
      En: 'Professional profile and experience.',
      Es: 'Perfil profesional y experiencia.',
    },
    Telegram: {
      En: 'Fastest way to reach me directly.',
      Es: 'La forma más rápida de hablarme directo.',
    },
    X: {
      En: 'Short thoughts on dev and security.',
      Es: 'Ideas cortas sobre desarrollo y seguridad.',
    },
    Instagram: {
      En: 'Behind the scenes and everyday stuff.',
      Es: 'Detrás de cámaras y el día a día.',
    },
    TikTok: {
      En: 'Short videos about code and setup.',
      Es: 'Videos cortos sobre código y mi setup.',
    },
    Reddit: {
      En: 'Threads and questions about dev and linux.',
      Es: 'Hilos y preguntas sobre desarrollo y linux.',
    },
    Email: {
      En: 'For work, collaborations or questions.',
      Es: 'Para trabajo, colaboraciones o preguntas.',
    },
  };
}
