package com.polytech.jeux.mapper;

import com.polytech.jeux.dto.UtilisateurDTO;
import com.polytech.jeux.entity.Utilisateur;
import org.springframework.stereotype.Component;

@Component
public class UtilisateurMapper {
    public static UtilisateurDTO toDto(Utilisateur utilisateur){
        return new UtilisateurDTO(
                utilisateur.getId(),
                utilisateur.getPrenom(),
                utilisateur.getNom(),
                utilisateur.getMail(),
                utilisateur.getPassword(),
                utilisateur.getUsername()
        );
    }

    public static Utilisateur toEntity(UtilisateurDTO dto){
        Utilisateur utilisateur = new Utilisateur();
        utilisateur.setId(dto.id() == null ? 0 : dto.id());
        utilisateur.setPrenom(dto.prenom());
        utilisateur.setNom(dto.nom());
        utilisateur.setMail(dto.mail());
        utilisateur.setPassword(dto.password());
        utilisateur.setUsername(dto.username());
        return utilisateur;
    }
}
