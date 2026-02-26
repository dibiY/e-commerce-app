import { inject, Injectable } from '@angular/core';
import { UpdateUserCommand } from '../../domain/commands/user.commands';
import { User } from '../../domain/entities/user.entity';
import { USER_REPOSITORY } from '../tokens/user-repository.token';

@Injectable()
export class UpdateUserUseCase {
  private readonly repository = inject(USER_REPOSITORY);

  async execute(command: UpdateUserCommand): Promise<User | null> {
    return await this.repository.update(command);
  }
}
