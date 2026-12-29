package com.polytech.jeux.mapper;

import com.polytech.jeux.dto.CoordonneesDTO;
import com.polytech.jeux.entity.Coordonnees;
import org.springframework.stereotype.Component;


@Component
public class CoordonneesMapper {
    public static CoordonneesDTO toDto(Coordonnees coordonnees){
        return new CoordonneesDTO(
                coordonnees.getId(),
                coordonnees.getLatitude(),
                coordonnees.getLongitude(),
                coordonnees.getJeux_id()
        );
    }

    public static Coordonnees toEntity(CoordonneesDTO dto){
        Coordonnees coordonnees = new Coordonnees();
        coordonnees.setId(dto.id());
        coordonnees.setJeux_id(dto.jeux_id());
        coordonnees.setLatitude(dto.latitude());
        coordonnees.setLongitude(dto.longitude());
        return coordonnees;
    }
}
