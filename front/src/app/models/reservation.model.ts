import { DatePipe } from "@angular/common";

export interface ReservationModel {
    id: number;
    utilisateur_id: number;
    jeux_id: number;
    reservation: number;
    date_debut: DatePipe;
    date_fin: DatePipe;
}
