import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CreateProductCommand } from '../../domain/commands/product.commands';
import { Product } from '../../domain/entities/product.entity';

export type ProductFormModel = {
  name: FormControl<string>;
  description: FormControl<string>;
  price: FormControl<number | null>;
  active: FormControl<boolean>;
};

export type ProductFormRawValue = {
  name: string;
  description: string;
  price: number | null;
  active: boolean;
};

export function createProductForm(): FormGroup<ProductFormModel> {
  return new FormGroup<ProductFormModel>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)]
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)]
    }),
    price: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(0)]
    }),
    active: new FormControl(true, {
      nonNullable: true
    })
  });
}

export function emptyProductFormValue(): ProductFormRawValue {
  return {
    name: '',
    description: '',
    price: null,
    active: true
  };
}

export function mapRawValueToCreateCommand(raw: ProductFormRawValue): CreateProductCommand {
  return {
    name: raw.name.trim(),
    description: raw.description.trim(),
    price: Number(raw.price),
    active: raw.active
  };
}

export function mapProductToFormValue(product: Product): ProductFormRawValue {
  return {
    name: product.name,
    description: product.description,
    price: product.price,
    active: product.active
  };
}
