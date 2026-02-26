import { CreateUserCommand, UpdateUserCommand } from '../../domain/commands/user.commands';
import { User } from '../../domain/entities/user.entity';
import { UserApiDto } from './user-api.dto';

export function mapApiDtoToUser(dto: UserApiDto): User {
  return {
    id: dto.id,
    firstName: dto.firstName,
    lastName: dto.lastName,
    email: dto.email,
    phone: dto.phone,
    position: dto.position,
    department: dto.department,
    createdAt: dto.createdAt,
    updatedAt: dto.updatedAt
  };
}

export function mapCreateCommandToApiPayload(command: CreateUserCommand): Omit<UserApiDto, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    firstName: command.firstName,
    lastName: command.lastName,
    email: command.email,
    phone: command.phone,
    position: command.position,
    department: command.department
  };
}

export function mapUpdateCommandToApiPayload(command: UpdateUserCommand): Omit<UserApiDto, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    firstName: command.firstName,
    lastName: command.lastName,
    email: command.email,
    phone: command.phone,
    position: command.position,
    department: command.department
  };
}
