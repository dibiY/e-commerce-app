export interface CreateProductCommand {
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
}

export interface UpdateProductCommand {
  id: number;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
}
