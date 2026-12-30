package com.polytech.jeux.repository;

import com.polytech.jeux.entity.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Integer> {
    @Query("""
        SELECT r FROM Reservation r
        WHERE r.jeux_id = :jeuxId
          AND r.date_debut < :dateFin
          AND r.date_fin > :dateDebut
        """)
    List<Reservation> findOverlapping(
        @Param("jeuxId") int jeuxId,
        @Param("dateDebut") LocalDateTime dateDebut,
        @Param("dateFin") LocalDateTime dateFin
    );
}
