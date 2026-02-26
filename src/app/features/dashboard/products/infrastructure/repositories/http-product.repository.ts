import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CreateProductCommand, UpdateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../domain/repositories/product.repository';
import {
  mapApiDtoToProduct,
  mapCreateCommandToApiPayload,
  mapUpdateCommandToApiPayload
} from './product-api.mapper';
import { ProductApiDto } from './product-api.dto';

@Injectable()
export class HttpProductRepository implements ProductRepository {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = 'http://localhost:8080/api/products';

  async findAll(): Promise<Product[]> {
    const response = await firstValueFrom(this.http.get<ProductApiDto[]>(this.apiBaseUrl));
    return response.map(mapApiDtoToProduct);
  }

  async create(command: CreateProductCommand): Promise<Product> {
    const payload = mapCreateCommandToApiPayload(command);
    const response = await firstValueFrom(this.http.post<ProductApiDto>(this.apiBaseUrl, payload));
    return mapApiDtoToProduct(response);
  }

  async update(command: UpdateProductCommand): Promise<Product | null> {
    const payload = mapUpdateCommandToApiPayload(command);
    const response = await firstValueFrom(this.http.put<ProductApiDto>(`${this.apiBaseUrl}/${command.id}`, payload));
    return mapApiDtoToProduct(response);
  }

  async delete(id: number): Promise<boolean> {
    await firstValueFrom(this.http.delete<void>(`${this.apiBaseUrl}/${id}`));
    return true;
  }
}
