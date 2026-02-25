import { InjectionToken } from '@angular/core';
import { ProductRepository } from '../../domain/repositories/product.repository';

export const PRODUCT_REPOSITORY = new InjectionToken<ProductRepository>('PRODUCT_REPOSITORY');
