import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { LucideX } from '@lucide/angular';
import { Ui } from '../../Config';
import { Translate } from '../Translate/Translate';

let NextId = 0;

// panel de vista previa: se abre con click como modal, en celular sale desde abajo
@Component({
  selector: 'app-preview-panel',
  imports: [LucideX, Translate],
  templateUrl: './PreviewPanel.html',
  styleUrl: './PreviewPanel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreviewPanel {
  readonly Label = input.required<string>();
  protected readonly Ui = Ui;
  protected readonly TitleId = `preview-${NextId++}`;
  protected readonly IsOpen = signal(false);

  private readonly Panel = viewChild.required<ElementRef<HTMLDialogElement>>('Panel');

  Show(): void {
    const El = this.Panel().nativeElement;
    if (El.open) return;
    El.showModal();
    this.IsOpen.set(true);
  }

  Close(): void {
    this.Panel().nativeElement.close();
  }

  protected OnClosed(): void {
    this.IsOpen.set(false);
  }

  // click fuera de la hoja cierra el modal
  protected OnClick(Event: MouseEvent): void {
    if (Event.target === this.Panel().nativeElement) this.Close();
  }
}
