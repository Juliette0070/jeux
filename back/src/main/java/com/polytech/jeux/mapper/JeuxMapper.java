package com.polytech.jeux.mapper;

import com.polytech.jeux.dto.JeuxDTO;
import com.polytech.jeux.dto.CoordonneesDTO;
import com.polytech.jeux.entity.Jeux;
import com.polytech.jeux.entity.Coordonnees;
import org.springframework.stereotype.Component;


@Component
public class JeuxMapper {
    public static JeuxDTO toDto(Jeux jeux, Coordonnees coordonnees) {
        CoordonneesDTO coordonneesDTO = null;
        if (coordonnees != null) {
            coordonneesDTO = new CoordonneesDTO(
                    coordonnees.getId(),
                    coordonnees.getLatitude(),
                    coordonnees.getLongitude(),
                    coordonnees.getJeux_id()
            );
        }
        return new JeuxDTO(
                jeux.getId(),
                jeux.getNom(),
                jeux.getQuantite(),
                jeux.getDescription(),
                coordonneesDTO
        );
    }

    public static Jeux toEntity(JeuxDTO dto){
        Jeux jeux = new Jeux();
        jeux.setId(dto.id());
        jeux.setNom(dto.nom());
        jeux.setQuantite(dto.quantite());
        jeux.setDescription(dto.description());
        return jeux;
    }

    public Coordonnees toCoordonneesEntity(CoordonneesDTO dto, int jeuxId) {
        if (dto == null) {
            return null;
        }
        Coordonnees coord = new Coordonnees();
        coord.setId(dto.id());
        coord.setLatitude(dto.latitude());
        coord.setLongitude(dto.longitude());
        coord.setJeux_id(jeuxId);
        return coord;
    }
}
