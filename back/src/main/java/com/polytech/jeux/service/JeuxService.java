package com.polytech.jeux.service;

import com.polytech.jeux.dto.JeuxDTO;
import com.polytech.jeux.entity.Coordonnees;
import com.polytech.jeux.entity.Jeux;
import com.polytech.jeux.mapper.JeuxMapper;
import com.polytech.jeux.repository.CoordonneesRepository;
import com.polytech.jeux.repository.JeuxRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


@Service
@Transactional
public class JeuxService {
    @Autowired
    private JeuxRepository jeuxRepository;
    @Autowired
    private CoordonneesRepository coordonneesRepository;
    @Autowired
    private JeuxMapper jeuxMapper;

    public JeuxDTO add(JeuxDTO jeuxDTO)
    {
        Jeux jeux = jeuxMapper.toEntity(jeuxDTO);
        Jeux savedJeux = jeuxRepository.save(jeux);

        Coordonnees savedCoord = null;
        if (jeuxDTO.coordonnees() != null) {
            Coordonnees coord = jeuxMapper.toCoordonneesEntity(jeuxDTO.coordonnees(), savedJeux.getId());
            savedCoord = coordonneesRepository.save(coord);
        }
        return jeuxMapper.toDto(savedJeux, savedCoord);
    }

    public JeuxDTO findById(int id) throws NotFoundException {
        Jeux jeux = jeuxRepository.findById(id).orElse(null);
        if (jeux == null) {
            throw new NotFoundException();
        }
        Coordonnees coordonnees = coordonneesRepository.findByJeuxId(id);
        return jeuxMapper.toDto(jeux, coordonnees);
    }

    public List<JeuxDTO> findAll() {
        List<Jeux> jeuxList = jeuxRepository.findAll();
        List<JeuxDTO> jeuxListDto = new ArrayList<>();

        for (Jeux jeux : jeuxList) {
            Coordonnees coord = coordonneesRepository.findByJeuxId(jeux.getId());
            jeuxListDto.add(jeuxMapper.toDto(jeux, coord));
        }
        return jeuxListDto;
    }

    public JeuxDTO update(int id, JeuxDTO jeuxDto) {
        Optional<Jeux> existingJeux = jeuxRepository.findById(id);
        Jeux jeux = existingJeux.get();

        jeux.setNom(jeuxDto.nom());
        jeux.setQuantite(jeuxDto.quantite());
        jeux.setDescription(jeuxDto.description());
        Jeux updateJeux = jeuxRepository.save(jeux);

        Coordonnees savedCoord = null;
        if (jeuxDto.coordonnees() != null) {
            Coordonnees coord = coordonneesRepository.findByJeuxId(id);
            coord.setLatitude(jeuxDto.coordonnees().latitude());
            coord.setLongitude(jeuxDto.coordonnees().longitude());
            coord.setJeux_id(id);
            savedCoord = coordonneesRepository.save(coord);
        }

        return jeuxMapper.toDto(updateJeux, savedCoord);
    }

    public void delete(int id) {
        Optional<Jeux> existingJeux = jeuxRepository.findById(id);
        Jeux jeux = existingJeux.get();
        Coordonnees coordonnees =  coordonneesRepository.findByJeuxId(id);
        coordonneesRepository.delete(coordonnees);
        jeuxRepository.delete(jeux);
    }
}
