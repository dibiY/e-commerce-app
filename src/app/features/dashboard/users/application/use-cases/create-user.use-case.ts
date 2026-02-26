import { inject, Injectable } from '@angular/core';
import { CreateUserCommand } from '../../domain/commands/user.commands';
import { User } from '../../domain/entities/user.entity';
import { USER_REPOSITORY } from '../tokens/user-repository.token';

@Injectable()
export class CreateUserUseCase {
  private readonly repository = inject(USER_REPOSITORY);

  async execute(command: CreateUserCommand): Promise<User> {
    return await this.repository.create(command);
  }
}
