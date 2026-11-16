import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { LucideX } from '@lucide/angular';

let NextId = 0;

// panel de vista previa, dialog nativo: trae esc, foco atrapado y fondo inerte
@Component({
  selector: 'app-preview-panel',
  imports: [LucideX],
  templateUrl: './PreviewPanel.html',
  styleUrl: './PreviewPanel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PreviewPanel {
  readonly Label = input.required<string>();
  protected readonly TitleId = `preview-${NextId++}`;
  protected readonly IsOpen = signal(false);

  private readonly Panel = viewChild.required<ElementRef<HTMLDialogElement>>('Panel');

  Show(): void {
    this.Panel().nativeElement.showModal();
    this.IsOpen.set(true);
  }

  Close(): void {
    this.Panel().nativeElement.close();
  }

  protected OnClosed(): void {
    this.IsOpen.set(false);
  }

  // click fuera de la hoja cierra
  protected OnClick(Event: MouseEvent): void {
    if (Event.target === this.Panel().nativeElement) this.Close();
  }
}
