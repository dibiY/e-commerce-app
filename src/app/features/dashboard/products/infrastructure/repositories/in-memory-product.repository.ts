import { Injectable } from '@angular/core';
import { CreateProductCommand, UpdateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../domain/repositories/product.repository';

@Injectable()
export class InMemoryProductRepository implements ProductRepository {
  private products: Product[] = [
    { id: 1, name: 'Clavier Mécanique', sku: 'KB-001', price: 89.9, stock: 34, category: 'Informatique' },
    { id: 2, name: 'Casque Bluetooth', sku: 'AU-109', price: 59.5, stock: 18, category: 'Audio' }
  ];

  findAll(): Product[] {
    return [...this.products];
  }

  create(command: CreateProductCommand): Product {
    const nextId = this.products.reduce((maxId, product) => Math.max(maxId, product.id), 0) + 1;
    const product: Product = { id: nextId, ...command };
    this.products = [...this.products, product];
    return product;
  }

  update(command: UpdateProductCommand): Product | null {
    let updated: Product | null = null;

    this.products = this.products.map((product) => {
      if (product.id !== command.id) {
        return product;
      }

      updated = {
        id: command.id,
        name: command.name,
        sku: command.sku,
        price: command.price,
        stock: command.stock,
        category: command.category
      };

      return updated;
    });

    return updated;
  }

  delete(id: number): boolean {
    const previousSize = this.products.length;
    this.products = this.products.filter((product) => product.id !== id);
    return this.products.length !== previousSize;
  }
}
