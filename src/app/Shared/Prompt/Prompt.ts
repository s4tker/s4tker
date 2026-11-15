import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Site } from '../../Config';

// la firma user@host, es el logo del sitio
@Component({
  selector: 'app-prompt',
  imports: [RouterLink],
  templateUrl: './Prompt.html',
  styleUrl: './Prompt.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Prompt {
  protected readonly Site = Site;
}
