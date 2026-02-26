import { Routes } from '@angular/router';
import { PRODUCT_REPOSITORY } from './products/application/tokens/product-repository.token';
import { ProductsFacade } from './products/application/facades/products.facade';
import { CreateProductUseCase } from './products/application/use-cases/create-product.use-case';
import { DeleteProductUseCase } from './products/application/use-cases/delete-product.use-case';
import { ListProductsUseCase } from './products/application/use-cases/list-products.use-case';
import { UpdateProductUseCase } from './products/application/use-cases/update-product.use-case';
import { HttpProductRepository } from './products/infrastructure/repositories/http-product.repository';
import { USER_REPOSITORY } from './users/application/tokens/user-repository.token';
import { UsersFacade } from './users/application/facades/users.facade';
import { CreateUserUseCase } from './users/application/use-cases/create-user.use-case';
import { DeleteUserUseCase } from './users/application/use-cases/delete-user.use-case';
import { ListUsersUseCase } from './users/application/use-cases/list-users.use-case';
import { UpdateUserUseCase } from './users/application/use-cases/update-user.use-case';
import { HttpUserRepository } from './users/infrastructure/repositories/http-user.repository';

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
          { provide: PRODUCT_REPOSITORY, useClass: HttpProductRepository },
          ListProductsUseCase,
          CreateProductUseCase,
          UpdateProductUseCase,
          DeleteProductUseCase,
          ProductsFacade
        ],
        loadComponent: () =>
          import('./products/presentation/products-page.component').then((m) => m.ProductsPageComponent)
      },
      {
        path: 'users',
        providers: [
          { provide: USER_REPOSITORY, useClass: HttpUserRepository },
          ListUsersUseCase,
          CreateUserUseCase,
          UpdateUserUseCase,
          DeleteUserUseCase,
          UsersFacade
        ],
        loadComponent: () =>
          import('./users/presentation/users-page.component').then((m) => m.UsersPageComponent)
      }
    ]
  }
];
