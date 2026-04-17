import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';

import { UserService } from './user.service';
import { User } from '../models/user.model';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  const mockUsers: User[] = [
    { id: 1, name: 'Ana Souza', email: 'ana@email.com', city: 'Campinas', company: 'Tech One' },
    { id: 2, name: 'Bruno Lima', email: 'bruno@email.com', city: 'São Paulo', company: 'Dev House' },
    { id: 3, name: 'Carla Mendes', email: 'carla@email.com', city: 'Rio', company: 'Cloud Pro' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deve buscar todos os usuários', async () => {
    const promise = firstValueFrom(service.getUsers());

    const req = httpMock.expectOne('/assets/users.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers);

    const users = await promise;
    expect(users).toEqual(mockUsers);
    expect(users.length).toBe(3);
  });

  it('deve filtrar usuários pelo nome', async () => {
    const promise = firstValueFrom(service.searchUsers('ana'));

    const req = httpMock.expectOne('/assets/users.json');
    req.flush(mockUsers);

    const users = await promise;
    expect(users.length).toBe(1);
    expect(users[0].name).toBe('Ana Souza');
  });

  it('deve retornar todos quando termo estiver vazio', async () => {
    const promise = firstValueFrom(service.searchUsers(''));

    const req = httpMock.expectOne('/assets/users.json');
    req.flush(mockUsers);

    const users = await promise;
    expect(users.length).toBe(3);
  });

  it('deve filtrar por cidade ou empresa', async () => {
    const promise = firstValueFrom(service.searchUsers('tech'));

    const req = httpMock.expectOne('/assets/users.json');
    req.flush(mockUsers);

    const users = await promise;
    expect(users.length).toBe(1);
    expect(users[0].company).toBe('Tech One');
  });
});