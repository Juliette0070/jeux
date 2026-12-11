package com.polytech.jeux.dto;

public record JeuxDTO (
        int id,
        String nom,
        int quantite,
        String description,
        CoordonneesDTO coordonnees
){}
