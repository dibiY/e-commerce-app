import { computed, inject, Injectable, signal } from '@angular/core';
import { CreateProductCommand, UpdateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';
import { CreateProductUseCase } from '../use-cases/create-product.use-case';
import { DeleteProductUseCase } from '../use-cases/delete-product.use-case';
import { ListProductsUseCase } from '../use-cases/list-products.use-case';
import { UpdateProductUseCase } from '../use-cases/update-product.use-case';

@Injectable()
export class ProductsFacade {
  private readonly listProductsUseCase = inject(ListProductsUseCase);
  private readonly createProductUseCase = inject(CreateProductUseCase);
  private readonly updateProductUseCase = inject(UpdateProductUseCase);
  private readonly deleteProductUseCase = inject(DeleteProductUseCase);

  private readonly productsState = signal<Product[]>([]);
  readonly products = this.productsState.asReadonly();
  readonly totalProducts = computed(() => this.productsState().length);

  loadProducts(): void {
    this.productsState.set(this.listProductsUseCase.execute());
  }

  create(command: CreateProductCommand): void {
    this.createProductUseCase.execute(command);
    this.loadProducts();
  }

  update(command: UpdateProductCommand): void {
    this.updateProductUseCase.execute(command);
    this.loadProducts();
  }

  delete(id: number): void {
    this.deleteProductUseCase.execute(id);
    this.loadProducts();
  }
}
