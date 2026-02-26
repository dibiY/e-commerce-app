import { ChangeDetectionStrategy, Component, output, input } from '@angular/core';

@Component({
  selector: 'app-ui-modal',
  templateUrl: './ui-modal.component.html',
  styleUrl: './ui-modal.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UiModalComponent {
  readonly isOpen = input(false);
  readonly title = input('');
  readonly titleId = input('modal-title');
  readonly closeLabel = input('Fermer');

  readonly closed = output<void>();

  close(): void {
    this.closed.emit();
  }
}
