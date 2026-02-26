import { inject, Injectable } from '@angular/core';
import { User } from '../../domain/entities/user.entity';
import { USER_REPOSITORY } from '../tokens/user-repository.token';

@Injectable()
export class ListUsersUseCase {
  private readonly repository = inject(USER_REPOSITORY);

  async execute(): Promise<User[]> {
    return await this.repository.findAll();
  }
}
