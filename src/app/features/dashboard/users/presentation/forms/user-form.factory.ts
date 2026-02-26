import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CreateUserCommand } from '../../domain/commands/user.commands';
import { User } from '../../domain/entities/user.entity';

export type UserFormModel = {
  firstName: FormControl<string>;
  lastName: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  position: FormControl<string>;
  department: FormControl<string>;
};

export type UserFormRawValue = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  department: string;
};

export function createUserForm(): FormGroup<UserFormModel> {
  return new FormGroup<UserFormModel>({
    firstName: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    lastName: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    position: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    department: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });
}

export function emptyUserFormValue(): UserFormRawValue {
  return {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    position: '',
    department: ''
  };
}

export function mapRawValueToCreateCommand(raw: UserFormRawValue): CreateUserCommand {
  return {
    firstName: raw.firstName.trim(),
    lastName: raw.lastName.trim(),
    email: raw.email.trim(),
    phone: raw.phone.trim(),
    position: raw.position.trim(),
    department: raw.department.trim()
  };
}

export function mapUserToFormValue(user: User): UserFormRawValue {
  return {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    position: user.position,
    department: user.department
  };
}
