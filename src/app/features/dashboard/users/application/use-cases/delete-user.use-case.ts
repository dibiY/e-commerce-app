import { inject, Injectable } from '@angular/core';
import { USER_REPOSITORY } from '../tokens/user-repository.token';

@Injectable()
export class DeleteUserUseCase {
  private readonly repository = inject(USER_REPOSITORY);

  async execute(id: number): Promise<boolean> {
    return await this.repository.delete(id);
  }
}
