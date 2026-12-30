package com.polytech.jeux.mapper;

import com.polytech.jeux.dto.ReservationDTO;
import com.polytech.jeux.entity.Reservation;
import org.springframework.stereotype.Component;


@Component
public class ReservationMapper {
    public static ReservationDTO toDto(Reservation reservation){
        return new ReservationDTO(
                reservation.getId(),
                reservation.getUtilisateur_id(),
                reservation.getJeux_id(),
                reservation.getReservation(),
                reservation.getDate_debut(),
                reservation.getDate_fin()
        );
    }

    public static Reservation toEntity(ReservationDTO dto){
        Reservation reservation = new Reservation();
        reservation.setId(dto.id());
        reservation.setUtilisateur_id(dto.utilisateur_id());
        reservation.setJeux_id(dto.jeux_id());
        reservation.setReservation(dto.reservation());
        reservation.setDate_debut(dto.date_debut());
        reservation.setDate_fin(dto.date_fin());
        return reservation;
    }
}
