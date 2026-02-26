import { inject, Injectable } from '@angular/core';
import { Product } from '../../domain/entities/product.entity';
import { PRODUCT_REPOSITORY } from '../tokens/product-repository.token';

@Injectable()
export class ListProductsUseCase {
  private readonly repository = inject(PRODUCT_REPOSITORY);

  async execute(): Promise<Product[]> {
    return await this.repository.findAll();
  }
}
