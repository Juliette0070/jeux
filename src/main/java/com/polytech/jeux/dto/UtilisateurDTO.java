package com.polytech.jeux.dto;

public record UtilisateurDTO (
    int id,
    String prenom,
    String nom,
    String mail,
    String password,
    String username
){}
