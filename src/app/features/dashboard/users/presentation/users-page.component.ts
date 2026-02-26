import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe, isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { ConfirmDialogComponent } from '../../../../shared/ui/confirm-dialog/confirm-dialog.component';
import { UiModalComponent } from '../../../../shared/ui/modal/ui-modal.component';
import { ToastService } from '../../../../shared/ui/services/toast.service';
import { ToastContainerComponent } from '../../../../shared/ui/toast/toast-container.component';
import { User } from '../domain/entities/user.entity';
import { UsersFacade } from '../application/facades/users.facade';
import {
  createUserForm,
  emptyUserFormValue,
  mapRawValueToCreateCommand,
  mapUserToFormValue
} from './forms/user-form.factory';

@Component({
  selector: 'app-users-page',
  imports: [ReactiveFormsModule, DatePipe, UiModalComponent, ConfirmDialogComponent, ToastContainerComponent],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersPageComponent {
  private readonly usersFacade = inject(UsersFacade);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly toastService = inject(ToastService);

  readonly users = this.usersFacade.users;
  readonly editingUserId = signal<number | null>(null);
  readonly isFormModalOpen = signal(false);
  readonly pendingDeleteUser = signal<User | null>(null);
  readonly loadingUsers = signal(false);
  readonly formSubmitted = signal(false);

  readonly form = createUserForm();

  readonly isEditing = computed(() => this.editingUserId() !== null);
  readonly submitLabel = computed(() => (this.isEditing() ? 'Mettre à jour' : 'Ajouter'));

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      void this.initializeUsers();
    }
  }

  private async initializeUsers(): Promise<void> {
    this.loadingUsers.set(true);

    try {
      await this.usersFacade.loadUsers();
    } catch (error: unknown) {
      this.toastService.error(this.getErrorMessage(error, 'Impossible de charger les utilisateurs'));
    } finally {
      this.loadingUsers.set(false);
    }
  }

  openCreateModal(): void {
    this.editingUserId.set(null);
    this.formSubmitted.set(false);
    this.form.reset(emptyUserFormValue());
    this.isFormModalOpen.set(true);
  }

  openEditModal(user: User): void {
    this.editingUserId.set(user.id);
    this.formSubmitted.set(false);
    this.form.setValue(mapUserToFormValue(user));
    this.isFormModalOpen.set(true);
  }

  closeFormModal(): void {
    this.isFormModalOpen.set(false);
    this.resetForm();
  }

  requestDelete(user: User): void {
    this.pendingDeleteUser.set(user);
  }

  cancelDelete(): void {
    this.pendingDeleteUser.set(null);
  }

  async confirmDelete(): Promise<void> {
    const user = this.pendingDeleteUser();

    if (!user) {
      this.toastService.alert('Aucun utilisateur sélectionné pour la suppression');
      return;
    }

    try {
      await this.usersFacade.delete(user.id);
    } catch (error: unknown) {
      this.toastService.error(this.getErrorMessage(error, 'Erreur lors de la suppression de l\'utilisateur'));
      return;
    }

    if (this.editingUserId() === user.id) {
      this.closeFormModal();
    }

    this.pendingDeleteUser.set(null);
    this.toastService.success('Utilisateur supprimé avec succès');
  }

  async onSubmit(): Promise<void> {
    this.formSubmitted.set(true);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toastService.alert('Veuillez corriger les champs du formulaire');
      return;
    }

    const payload = mapRawValueToCreateCommand(this.form.getRawValue());
    const editingId = this.editingUserId();

    try {
      if (editingId !== null) {
        await this.usersFacade.update({ id: editingId, ...payload });
        this.toastService.success('Utilisateur mis à jour avec succès');
      } else {
        await this.usersFacade.create(payload);
        this.toastService.success('Utilisateur ajouté avec succès');
      }
    } catch (error: unknown) {
      this.toastService.error(this.getErrorMessage(error, 'Erreur lors de l\'enregistrement de l\'utilisateur'));
      return;
    }

    this.isFormModalOpen.set(false);
    this.resetForm();
  }

  trackById(_index: number, user: User): number {
    return user.id;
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
    this.form.reset(emptyUserFormValue());
    this.editingUserId.set(null);
    this.formSubmitted.set(false);
  }
}
