import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductsFacade } from '../application/facades/products.facade';
import { Product } from '../domain/entities/product.entity';
import {
  createProductForm,
  emptyProductFormValue,
  mapProductToFormValue,
  mapRawValueToCreateCommand
} from './forms/product-form.factory';

interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'alert';
}

@Component({
  selector: 'app-products-page',
  imports: [ReactiveFormsModule, CurrencyPipe],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsPageComponent {
  private readonly productsFacade = inject(ProductsFacade);
  private toastCounter = 0;

  readonly products = this.productsFacade.products;
  readonly editingProductId = signal<number | null>(null);
  readonly isFormModalOpen = signal(false);
  readonly pendingDeleteProduct = signal<Product | null>(null);
  readonly formSubmitted = signal(false);
  readonly toasts = signal<ToastMessage[]>([]);

  readonly form = createProductForm();

  readonly isEditing = computed(() => this.editingProductId() !== null);
  readonly submitLabel = computed(() => (this.isEditing() ? 'Mettre à jour' : 'Ajouter'));

  constructor() {
    this.productsFacade.loadProducts();
  }

  openCreateModal(): void {
    this.editingProductId.set(null);
    this.formSubmitted.set(false);
    this.form.reset(emptyProductFormValue());
    this.isFormModalOpen.set(true);
  }

  openEditModal(product: Product): void {
    this.editingProductId.set(product.id);
    this.formSubmitted.set(false);
    this.form.setValue(mapProductToFormValue(product));
    this.isFormModalOpen.set(true);
  }

  closeFormModal(): void {
    this.isFormModalOpen.set(false);
    this.resetForm();
  }

  requestDelete(product: Product): void {
    this.pendingDeleteProduct.set(product);
  }

  cancelDelete(): void {
    this.pendingDeleteProduct.set(null);
  }

  confirmDelete(): void {
    const product = this.pendingDeleteProduct();

    if (!product) {
      this.pushToast('Aucun produit sélectionné pour la suppression', 'alert');
      return;
    }

    try {
      this.productsFacade.delete(product.id);
    } catch {
      this.pushToast('Erreur lors de la suppression du produit', 'error');
      return;
    }

    if (this.editingProductId() === product.id) {
      this.closeFormModal();
    }

    this.pendingDeleteProduct.set(null);
    this.pushToast('Produit supprimé avec succès', 'success');
  }

  onSubmit(): void {
    this.formSubmitted.set(true);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.pushToast('Veuillez corriger les champs du formulaire', 'alert');
      return;
    }

    const payload = mapRawValueToCreateCommand(this.form.getRawValue());

    const editingId = this.editingProductId();

    try {
      if (editingId !== null) {
        this.productsFacade.update({ id: editingId, ...payload });
        this.pushToast('Produit mis à jour avec succès', 'success');
      } else {
        this.productsFacade.create(payload);
        this.pushToast('Produit ajouté avec succès', 'success');
      }
    } catch {
      this.pushToast('Erreur lors de l\'enregistrement du produit', 'error');
      return;
    }

    this.isFormModalOpen.set(false);
    this.resetForm();
  }

  trackById(_index: number, product: Product): number {
    return product.id;
  }

  removeToast(toastId: number): void {
    this.toasts.update((items) => items.filter((item) => item.id !== toastId));
  }

  private pushToast(message: string, type: ToastMessage['type']): void {
    const toastId = ++this.toastCounter;
    this.toasts.update((items) => [...items, { id: toastId, message, type }]);

    setTimeout(() => {
      this.removeToast(toastId);
    }, 2600);
  }

  private resetForm(): void {
    this.form.reset(emptyProductFormValue());
    this.editingProductId.set(null);
    this.formSubmitted.set(false);
  }
}
