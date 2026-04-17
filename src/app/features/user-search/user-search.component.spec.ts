import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { UserSearchComponent } from './user-search.component';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

describe('UserSearchComponent', () => {
  let component: UserSearchComponent;
  let fixture: ComponentFixture<UserSearchComponent>;

  const mockUsers: User[] = [
    { id: 1, name: 'Ana Souza', email: 'ana@email.com', city: 'Campinas', company: 'Tech One' },
    { id: 2, name: 'Bruno Lima', email: 'bruno@email.com', city: 'São Paulo', company: 'Dev House' }
  ];

  const userServiceMock = {
    searchUsers: (term: string) => {
      const filtered = mockUsers.filter((user) =>
        user.name.toLowerCase().includes(term.toLowerCase())
      );
      return of(term ? filtered : mockUsers);
    }
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserSearchComponent],
      providers: [
        {
          provide: UserService,
          useValue: userServiceMock
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar usuários iniciais', async () => {
    await new Promise((resolve) => setTimeout(resolve, 450));
    expect(component.users().length).toBe(2);
  });

  it('deve limpar a busca', () => {
    component.searchControl.setValue('Ana');
    component.clearSearch();
    expect(component.searchControl.value).toBe('');
  });

  it('deve atualizar totalUsers corretamente', () => {
    component.users.set(mockUsers);
    expect(component.totalUsers()).toBe(2);
  });

  it('deve mostrar erro quando o service falhar', async () => {
    const errorServiceMock = {
      searchUsers: () => throwError(() => new Error('Erro fake'))
    };

    await TestBed.resetTestingModule();

    await TestBed.configureTestingModule({
      imports: [UserSearchComponent],
      providers: [
        {
          provide: UserService,
          useValue: errorServiceMock
        }
      ]
    }).compileComponents();

    const errorFixture = TestBed.createComponent(UserSearchComponent);
    const errorComponent = errorFixture.componentInstance;
    errorFixture.detectChanges();

    await new Promise((resolve) => setTimeout(resolve, 450));

    expect(errorComponent.errorMessage()).toBe('Erro ao carregar usuários.');
    expect(errorComponent.users()).toEqual([]);
  });
});