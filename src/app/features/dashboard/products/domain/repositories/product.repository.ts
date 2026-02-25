import { CreateProductCommand, UpdateProductCommand } from '../commands/product.commands';
import { Product } from '../entities/product.entity';

export interface ProductRepository {
  findAll(): Product[];
  create(command: CreateProductCommand): Product;
  update(command: UpdateProductCommand): Product | null;
  delete(id: number): boolean;
}

// (supprimer la constante PRODUCT_REPOSITORY de ce fichier)
