import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser } from '../features/users/user.interface';

@Injectable({ providedIn: 'root' })
export class UsersApiService {
  readonly apiService = inject(HttpClient);

  getUsers(): Observable<IUser[]> {
    return this.apiService.get<IUser[]>(
      'https://286f38c322da79f6.mokky.dev/users'
    );
  }
}
