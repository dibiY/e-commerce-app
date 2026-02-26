import { CreateUserCommand, UpdateUserCommand } from '../commands/user.commands';
import { User } from '../entities/user.entity';

export interface UserRepository {
  findAll(): Promise<User[]>;
  create(command: CreateUserCommand): Promise<User>;
  update(command: UpdateUserCommand): Promise<User | null>;
  delete(id: number): Promise<boolean>;
}
