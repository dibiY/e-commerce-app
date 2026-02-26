import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { CreateUserCommand, UpdateUserCommand } from '../../domain/commands/user.commands';
import { User } from '../../domain/entities/user.entity';
import { UserRepository } from '../../domain/repositories/user.repository';
import {
  mapApiDtoToUser,
  mapCreateCommandToApiPayload,
  mapUpdateCommandToApiPayload
} from './user-api.mapper';
import { UserApiDto } from './user-api.dto';

@Injectable()
export class HttpUserRepository implements UserRepository {
  private readonly http = inject(HttpClient);
  private readonly apiBaseUrl = 'http://localhost:8080/api/users';

  async findAll(): Promise<User[]> {
    const response = await firstValueFrom(this.http.get<UserApiDto[]>(this.apiBaseUrl));
    return response.map(mapApiDtoToUser);
  }

  async create(command: CreateUserCommand): Promise<User> {
    const payload = mapCreateCommandToApiPayload(command);
    const response = await firstValueFrom(this.http.post<UserApiDto>(this.apiBaseUrl, payload));
    return mapApiDtoToUser(response);
  }

  async update(command: UpdateUserCommand): Promise<User | null> {
    const payload = mapUpdateCommandToApiPayload(command);
    const response = await firstValueFrom(this.http.put<UserApiDto>(`${this.apiBaseUrl}/${command.id}`, payload));
    return mapApiDtoToUser(response);
  }

  async delete(id: number): Promise<boolean> {
    await firstValueFrom(this.http.delete<void>(`${this.apiBaseUrl}/${id}`));
    return true;
  }
}
