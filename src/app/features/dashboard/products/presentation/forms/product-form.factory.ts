import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CreateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';

export type ProductFormModel = {
  name: FormControl<string>;
  sku: FormControl<string>;
  price: FormControl<number | null>;
  stock: FormControl<number | null>;
  category: FormControl<string>;
};

export type ProductFormRawValue = {
  name: string;
  sku: string;
  price: number | null;
  stock: number | null;
  category: string;
};

export function createProductForm(): FormGroup<ProductFormModel> {
  return new FormGroup<ProductFormModel>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)]
    }),
    sku: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    price: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(0)]
    }),
    stock: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(0)]
    }),
    category: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });
}

export function emptyProductFormValue(): ProductFormRawValue {
  return {
    name: '',
    sku: '',
    price: null,
    stock: null,
    category: ''
  };
}

export function mapRawValueToCreateCommand(raw: ProductFormRawValue): CreateProductCommand {
  return {
    name: raw.name.trim(),
    sku: raw.sku.trim(),
    category: raw.category.trim(),
    price: Number(raw.price),
    stock: Number(raw.stock)
  };
}

export function mapProductToFormValue(product: Product): ProductFormRawValue {
  return {
    name: product.name,
    sku: product.sku,
    price: product.price,
    stock: product.stock,
    category: product.category
  };
}
