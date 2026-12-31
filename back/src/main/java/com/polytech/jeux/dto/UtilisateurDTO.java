package com.polytech.jeux.dto;

public record UtilisateurDTO (
    Integer id,
    String prenom,
    String nom,
    String mail,
    String password,
    String username
){}
