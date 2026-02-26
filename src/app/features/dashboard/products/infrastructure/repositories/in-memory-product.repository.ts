import { Injectable } from '@angular/core';
import { CreateProductCommand, UpdateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../domain/repositories/product.repository';

@Injectable()
export class InMemoryProductRepository implements ProductRepository {
  private products: Product[] = [
    {
      id: 1,
      name: 'Clavier Mécanique',
      description: 'Clavier haute précision',
      price: 89.9,
      active: true,
      createdAt: '2026-01-01T10:00:00',
      updatedAt: '2026-01-01T10:00:00'
    },
    {
      id: 2,
      name: 'Casque Bluetooth',
      description: 'Casque sans fil avec réduction de bruit',
      price: 59.5,
      active: true,
      createdAt: '2026-01-02T12:00:00',
      updatedAt: '2026-01-02T12:00:00'
    }
  ];

  async findAll(): Promise<Product[]> {
    return [...this.products];
  }

  async create(command: CreateProductCommand): Promise<Product> {
    const now = new Date().toISOString();
    const nextId = this.products.reduce((maxId, product) => Math.max(maxId, product.id), 0) + 1;
    const product: Product = { id: nextId, ...command, createdAt: now, updatedAt: now };
    this.products = [...this.products, product];
    return product;
  }

  async update(command: UpdateProductCommand): Promise<Product | null> {
    let updated: Product | null = null;

    this.products = this.products.map((product) => {
      if (product.id !== command.id) {
        return product;
      }

      updated = {
        id: command.id,
        name: command.name,
        description: command.description,
        price: command.price,
        active: command.active,
        createdAt: product.createdAt,
        updatedAt: new Date().toISOString()
      };

      return updated;
    });

    return updated;
  }

  async delete(id: number): Promise<boolean> {
    const previousSize = this.products.length;
    this.products = this.products.filter((product) => product.id !== id);
    return this.products.length !== previousSize;
  }
}
