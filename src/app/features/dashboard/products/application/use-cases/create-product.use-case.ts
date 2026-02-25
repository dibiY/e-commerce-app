import { inject, Injectable } from '@angular/core';
import { CreateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';
import { PRODUCT_REPOSITORY } from '../tokens/product-repository.token';

@Injectable()
export class CreateProductUseCase {
  private readonly repository = inject(PRODUCT_REPOSITORY);

  execute(command: CreateProductCommand): Product {
    return this.repository.create(command);
  }
}
