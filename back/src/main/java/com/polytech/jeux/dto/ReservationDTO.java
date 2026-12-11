package com.polytech.jeux.dto;

import java.time.LocalDateTime;

public record ReservationDTO (
        int id,
        int utilisateur_id,
        int jeux_id,
        int reservation,
        LocalDateTime date_debut,
        LocalDateTime date_fin
){}
