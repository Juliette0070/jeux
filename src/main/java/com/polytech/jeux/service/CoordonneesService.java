package com.polytech.jeux.service;

import com.polytech.jeux.entity.Coordonnees;
import com.polytech.jeux.repository.CoordonneesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;

import java.util.List;


@Service
@Transactional
public class CoordonneesService {
    @Autowired
    private CoordonneesRepository coordonneesRepository;

    public Coordonnees add(Coordonnees coordonnees) {
        return coordonneesRepository.save(coordonnees);
    }

    public Coordonnees findById(int id) throws NotFoundException {
        Coordonnees coordonnees = coordonneesRepository.findById(id).orElse(null);
        if (coordonnees == null) {
            throw new NotFoundException();
        }
        return coordonnees;
    }

    public List<Coordonnees> findAll() {
        return coordonneesRepository.findAll();
    }

    public void update(Coordonnees coordonnees) {
        coordonneesRepository.save(coordonnees);
    }

    public void delete(Coordonnees coordonnees) {
        coordonneesRepository.delete(coordonnees);
    }
}
