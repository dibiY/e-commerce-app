import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'alert';

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private counter = 0;
  private readonly state = signal<ToastItem[]>([]);

  readonly toasts = this.state.asReadonly();

  show(message: string, type: ToastType, durationMs = 2600): void {
    const id = ++this.counter;
    this.state.update((items) => [...items, { id, message, type }]);

    setTimeout(() => {
      this.dismiss(id);
    }, durationMs);
  }

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  alert(message: string): void {
    this.show(message, 'alert');
  }

  dismiss(id: number): void {
    this.state.update((items) => items.filter((item) => item.id !== id));
  }
}
