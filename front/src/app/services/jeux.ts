import { inject, Injectable } from '@angular/core';
import { JeuxModel } from '../models/jeux.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class JeuxService {
    private http = inject(HttpClient);
    private url = '/api/v1/jeux';

    getAll(): Observable<JeuxModel[]> {
        return this.http.get<JeuxModel[]>(this.url);
    }

    getById(id: number): Observable<JeuxModel> {
        return this.http.get<JeuxModel>(`${this.url}/${id}`);
    }

    create(u: Omit<JeuxModel, 'id'>): Observable<JeuxModel> {
        return this.http.post<JeuxModel>(this.url, { id: 0, ...u });
    }

    update(id: number, u: JeuxModel): Observable<JeuxModel> {
        return this.http.put<JeuxModel>(`${this.url}/${id}`, u);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}
