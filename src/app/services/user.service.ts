import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, delay } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly http = inject(HttpClient);

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('/assets/users.json').pipe(
      delay(300)
    );
  }

  searchUsers(term: string): Observable<User[]> {
    return this.getUsers().pipe(
      map((users) => {
        const normalizedTerm = term.trim().toLowerCase();

        if (!normalizedTerm) {
          return users;
        }

        return users.filter((user) =>
          user.name.toLowerCase().includes(normalizedTerm) ||
          user.email.toLowerCase().includes(normalizedTerm) ||
          user.city.toLowerCase().includes(normalizedTerm) ||
          user.company.toLowerCase().includes(normalizedTerm)
        );
      })
    );
  }
}