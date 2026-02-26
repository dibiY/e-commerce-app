export interface CreateProductCommand {
  name: string;
  description: string;
  price: number;
  active: boolean;
}

export interface UpdateProductCommand {
  id: number;
  name: string;
  description: string;
  price: number;
  active: boolean;
}
