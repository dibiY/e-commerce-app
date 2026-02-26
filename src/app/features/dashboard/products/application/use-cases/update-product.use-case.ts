import { inject, Injectable } from '@angular/core';
import { UpdateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';
import { PRODUCT_REPOSITORY } from '../tokens/product-repository.token';

@Injectable()
export class UpdateProductUseCase {
  private readonly repository = inject(PRODUCT_REPOSITORY);

  async execute(command: UpdateProductCommand): Promise<Product | null> {
    return await this.repository.update(command);
  }
}
