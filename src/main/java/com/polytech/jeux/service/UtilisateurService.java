package com.polytech.jeux.service;

import com.polytech.jeux.entity.Utilisateur;
import com.polytech.jeux.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;

import java.util.List;

@Service
@Transactional
public class UtilisateurService {
    @Autowired //baeldung
    private UtilisateurRepository utilisateurRepository;

    public Utilisateur save(Utilisateur utilisateur) {
        return utilisateurRepository.save(utilisateur);
    }

    public Utilisateur findById(int id) throws NotFoundException {
        Utilisateur utilisateur = utilisateurRepository.findById(id).orElse(null);
        if (utilisateur == null) {
            throw new NotFoundException();
        }
        return utilisateur;
    }

    public List<Utilisateur> findAll() {
        return utilisateurRepository.findAll();
    }

    public Utilisateur update(int id, Utilisateur utilisateur) {
        Utilisateur util = utilisateurRepository.findById(id).orElse(null);
        if  (util == null) {
            throw new RuntimeException();
        }
        util.setNom(utilisateur.getNom());
        util.setPrenom(utilisateur.getPrenom());
        util.setMail(utilisateur.getMail());
        util.setPassword(utilisateur.getPassword());
        utilisateurRepository.save(util);
        return util;
    }

    public void delete(int id) throws NotFoundException {
        utilisateurRepository.delete(findById(id));
    }
}
