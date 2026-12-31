import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { UtilisateurModel } from '../models/utilisateur.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private cle = 'utilisateur-connecte';

  login(username: string, password: string): Observable<UtilisateurModel> {
    return this.http
      .post<UtilisateurModel>('/api/v1/users/login', { username, password })
      .pipe(tap((u) => sessionStorage.setItem(this.cle, JSON.stringify(u))));
  }

  logout(): void {
    sessionStorage.removeItem(this.cle);
  }

  estConnecte(): boolean {
    return sessionStorage.getItem(this.cle) !== null;
  }
}
