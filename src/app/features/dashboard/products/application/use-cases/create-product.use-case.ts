import { inject, Injectable } from '@angular/core';
import { CreateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';
import { PRODUCT_REPOSITORY } from '../tokens/product-repository.token';

@Injectable()
export class CreateProductUseCase {
  private readonly repository = inject(PRODUCT_REPOSITORY);

  async execute(command: CreateProductCommand): Promise<Product> {
    return await this.repository.create(command);
  }
}
