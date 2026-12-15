import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Utilisateur } from '../models/utilisateur.model';

@Injectable({
  providedIn: 'root',
})
export class UtilisateurService {
    private http = inject(HttpClient);
    private url = '/api/v1/users'

    getAll(): Observable<Utilisateur[]> {
        return this.http.get<Utilisateur[]>(this.url);
    }

    getById(id: number): Observable<Utilisateur> {
        return this.http.get<Utilisateur>(`${this.url}/${id}`);
    }

    create(u: Omit<Utilisateur, 'id'>): Observable<Utilisateur> {
        return this.http.post<Utilisateur>(this.url, { id: 0, ...u });
    }

    update(id: number, u: Utilisateur): Observable<Utilisateur> {
        return this.http.put<Utilisateur>(`${this.url}/${id}`, u);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}
