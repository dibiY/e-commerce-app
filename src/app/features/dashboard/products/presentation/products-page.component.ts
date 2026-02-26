import { ChangeDetectionStrategy, Component, computed, inject, PLATFORM_ID, signal } from '@angular/core';
import { CurrencyPipe, DatePipe, isPlatformBrowser } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ConfirmDialogComponent } from '../../../../shared/ui/confirm-dialog/confirm-dialog.component';
import { UiModalComponent } from '../../../../shared/ui/modal/ui-modal.component';
import { ToastService } from '../../../../shared/ui/services/toast.service';
import { ToastContainerComponent } from '../../../../shared/ui/toast/toast-container.component';
import { ProductsFacade } from '../application/facades/products.facade';
import { Product } from '../domain/entities/product.entity';
import {
  createProductForm,
  emptyProductFormValue,
  mapProductToFormValue,
  mapRawValueToCreateCommand
} from './forms/product-form.factory';

@Component({
  selector: 'app-products-page',
  imports: [
    ReactiveFormsModule,
    CurrencyPipe,
    DatePipe,
    UiModalComponent,
    ConfirmDialogComponent,
    ToastContainerComponent
  ],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsPageComponent {
  private readonly productsFacade = inject(ProductsFacade);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly toastService = inject(ToastService);

  readonly products = this.productsFacade.products;
  readonly editingProductId = signal<number | null>(null);
  readonly isFormModalOpen = signal(false);
  readonly pendingDeleteProduct = signal<Product | null>(null);
  readonly loadingProducts = signal(false);
  readonly formSubmitted = signal(false);

  readonly form = createProductForm();

  readonly isEditing = computed(() => this.editingProductId() !== null);
  readonly submitLabel = computed(() => (this.isEditing() ? 'Mettre à jour' : 'Ajouter'));

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      void this.initializeProducts();
    }
  }

  private async initializeProducts(): Promise<void> {
    this.loadingProducts.set(true);

    try {
      await this.productsFacade.loadProducts();
    } catch (error: unknown) {
      this.toastService.error(this.getErrorMessage(error, 'Impossible de charger les produits'));
    } finally {
      this.loadingProducts.set(false);
    }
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

  async confirmDelete(): Promise<void> {
    const product = this.pendingDeleteProduct();

    if (!product) {
      this.toastService.alert('Aucun produit sélectionné pour la suppression');
      return;
    }

    try {
      await this.productsFacade.delete(product.id);
    } catch (error: unknown) {
      this.toastService.error(this.getErrorMessage(error, 'Erreur lors de la suppression du produit'));
      return;
    }

    if (this.editingProductId() === product.id) {
      this.closeFormModal();
    }

    this.pendingDeleteProduct.set(null);
    this.toastService.success('Produit supprimé avec succès');
  }

  async onSubmit(): Promise<void> {
    this.formSubmitted.set(true);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toastService.alert('Veuillez corriger les champs du formulaire');
      return;
    }

    const payload = mapRawValueToCreateCommand(this.form.getRawValue());

    const editingId = this.editingProductId();

    try {
      if (editingId !== null) {
        await this.productsFacade.update({ id: editingId, ...payload });
        this.toastService.success('Produit mis à jour avec succès');
      } else {
        await this.productsFacade.create(payload);
        this.toastService.success('Produit ajouté avec succès');
      }
    } catch (error: unknown) {
      this.toastService.error(this.getErrorMessage(error, 'Erreur lors de l\'enregistrement du produit'));
      return;
    }

    this.isFormModalOpen.set(false);
    this.resetForm();
  }

  trackById(_index: number, product: Product): number {
    return product.id;
  }

  private getErrorMessage(error: unknown, fallbackMessage: string): string {
    if (error instanceof HttpErrorResponse) {
      const responseError = error.error;

      if (typeof responseError === 'string' && responseError.trim().length > 0) {
        return responseError;
      }

      if (
        responseError &&
        typeof responseError === 'object' &&
        'message' in responseError &&
        typeof responseError.message === 'string'
      ) {
        return responseError.message;
      }

      if (error.status === 0) {
        return 'API indisponible: vérifier que Spring Boot tourne sur le port 8080';
      }

      return `${fallbackMessage} (HTTP ${error.status})`;
    }

    return fallbackMessage;
  }

  private resetForm(): void {
    this.form.reset(emptyProductFormValue());
    this.editingProductId.set(null);
    this.formSubmitted.set(false);
  }
}
