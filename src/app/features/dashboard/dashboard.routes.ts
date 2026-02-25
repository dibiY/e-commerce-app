import { Routes } from '@angular/router';
import { PRODUCT_REPOSITORY } from './products/application/tokens/product-repository.token';
import { ProductsFacade } from './products/application/facades/products.facade';
import { CreateProductUseCase } from './products/application/use-cases/create-product.use-case';
import { DeleteProductUseCase } from './products/application/use-cases/delete-product.use-case';
import { ListProductsUseCase } from './products/application/use-cases/list-products.use-case';
import { UpdateProductUseCase } from './products/application/use-cases/update-product.use-case';
import { InMemoryProductRepository } from './products/infrastructure/repositories/in-memory-product.repository';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/dashboard-layout.component').then((m) => m.DashboardLayoutComponent),
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'products'
      },
      {
        path: 'products',
        providers: [
          { provide: PRODUCT_REPOSITORY, useClass: InMemoryProductRepository },
          ListProductsUseCase,
          CreateProductUseCase,
          UpdateProductUseCase,
          DeleteProductUseCase,
          ProductsFacade
        ],
        loadComponent: () =>
          import('./products/presentation/products-page.component').then((m) => m.ProductsPageComponent)
      }
    ]
  }
];
