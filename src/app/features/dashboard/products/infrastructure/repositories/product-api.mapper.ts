import { CreateProductCommand, UpdateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';
import { ProductApiDto } from './product-api.dto';

export function mapApiDtoToProduct(dto: ProductApiDto): Product {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    price: dto.price,
    active: dto.active,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt
  };
}

export function mapCreateCommandToApiPayload(command: CreateProductCommand): Omit<ProductApiDto, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    name: command.name,
    description: command.description,
    price: command.price,
    active: command.active
  };
}

export function mapUpdateCommandToApiPayload(command: UpdateProductCommand): Omit<ProductApiDto, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    name: command.name,
    description: command.description,
    price: command.price,
    active: command.active
  };
}
