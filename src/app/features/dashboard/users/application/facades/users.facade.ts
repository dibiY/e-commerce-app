import { computed, inject, Injectable, signal } from '@angular/core';
import { CreateUserCommand, UpdateUserCommand } from '../../domain/commands/user.commands';
import { User } from '../../domain/entities/user.entity';
import { CreateUserUseCase } from '../use-cases/create-user.use-case';
import { DeleteUserUseCase } from '../use-cases/delete-user.use-case';
import { ListUsersUseCase } from '../use-cases/list-users.use-case';
import { UpdateUserUseCase } from '../use-cases/update-user.use-case';

@Injectable()
export class UsersFacade {
  private readonly listUsersUseCase = inject(ListUsersUseCase);
  private readonly createUserUseCase = inject(CreateUserUseCase);
  private readonly updateUserUseCase = inject(UpdateUserUseCase);
  private readonly deleteUserUseCase = inject(DeleteUserUseCase);

  private readonly usersState = signal<User[]>([]);
  readonly users = this.usersState.asReadonly();
  readonly totalUsers = computed(() => this.usersState().length);

  async loadUsers(): Promise<void> {
    this.usersState.set(await this.listUsersUseCase.execute());
  }

  async create(command: CreateUserCommand): Promise<void> {
    await this.createUserUseCase.execute(command);
    await this.loadUsers();
  }

  async update(command: UpdateUserCommand): Promise<void> {
    await this.updateUserUseCase.execute(command);
    await this.loadUsers();
  }

  async delete(id: number): Promise<void> {
    await this.deleteUserUseCase.execute(id);
    await this.loadUsers();
  }
}
