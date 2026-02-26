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

  async loadProducts(): Promise<void> {
    this.productsState.set(await this.listProductsUseCase.execute());
  }

  async create(command: CreateProductCommand): Promise<void> {
    await this.createProductUseCase.execute(command);
    await this.loadProducts();
  }

  async update(command: UpdateProductCommand): Promise<void> {
    await this.updateProductUseCase.execute(command);
    await this.loadProducts();
  }

  async delete(id: number): Promise<void> {
    await this.deleteProductUseCase.execute(id);
    await this.loadProducts();
  }
}
