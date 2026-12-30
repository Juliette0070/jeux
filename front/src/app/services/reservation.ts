import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ReservationModel } from '../models/reservation.model';

@Injectable({
  providedIn: 'root',
})
export class ReservationService {
    private http = inject(HttpClient);
    private url = '/api/v1/reservations';

    getAll(): Observable<ReservationModel[]> {
        return this.http.get<ReservationModel[]>(this.url);
    }

    getById(id: number): Observable<ReservationModel> {
        return this.http.get<ReservationModel>(`${this.url}/${id}`);
    }

    create(u: Omit<ReservationModel, 'id'>): Observable<ReservationModel> {
        return this.http.post<ReservationModel>(this.url, { id: 0, ...u });
    }

    update(id: number, u: ReservationModel): Observable<ReservationModel> {
        return this.http.put<ReservationModel>(`${this.url}/${id}`, u);
    }

    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.url}/${id}`);
    }
}
