import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { UtilisateurModel } from '../models/utilisateur.model';

@Injectable({
  providedIn: 'root',
})
export class UtilisateurService {
    private http = inject(HttpClient);
    private url = '/api/v1/users';

    getAll(): Observable<UtilisateurModel[]> {
        return this.http.get<UtilisateurModel[]>(this.url);
    }

    getById(id: number): Observable<UtilisateurModel> {
        return this.http.get<UtilisateurModel>(`${this.url}/${id}`);
    }

    create(u: Omit<UtilisateurModel, 'id'>): Observable<UtilisateurModel> {
        return this.http.post<UtilisateurModel>(this.url, { id: 0, ...u });
    }

    update(id: number, u: UtilisateurModel): Observable<UtilisateurModel> {
        return this.http.put<UtilisateurModel>(`${this.url}/${id}`, u);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}
