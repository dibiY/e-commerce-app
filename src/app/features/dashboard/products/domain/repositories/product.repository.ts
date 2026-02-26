import { CreateProductCommand, UpdateProductCommand } from '../commands/product.commands';
import { Product } from '../entities/product.entity';

export interface ProductRepository {
  findAll(): Promise<Product[]>;
  create(command: CreateProductCommand): Promise<Product>;
  update(command: UpdateProductCommand): Promise<Product | null>;
  delete(id: number): Promise<boolean>;
}

// (supprimer la constante PRODUCT_REPOSITORY de ce fichier)
