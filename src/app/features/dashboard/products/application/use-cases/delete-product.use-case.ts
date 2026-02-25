import { inject, Injectable } from '@angular/core';
import { PRODUCT_REPOSITORY } from '../tokens/product-repository.token';

@Injectable()
export class DeleteProductUseCase {
  private readonly repository = inject(PRODUCT_REPOSITORY);

  execute(id: number): boolean {
    return this.repository.delete(id);
  }
}
