package com.polytech.jeux.service;

import com.polytech.jeux.entity.Utilisateur;
import com.polytech.jeux.exception.UtilisateurNotFoundException;
import com.polytech.jeux.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class UtilisateurService {
    @Autowired //baeldung
    private UtilisateurRepository utilisateurRepository;

    public Utilisateur save(Utilisateur utilisateur) {
        return utilisateurRepository.save(utilisateur);
    }

    public Utilisateur findById(int id) {
        return utilisateurRepository.findById(id)
                .orElseThrow(() -> new UtilisateurNotFoundException(id));
    }

    public List<Utilisateur> findAll() {
        return utilisateurRepository.findAll();
    }

    public Utilisateur update(int id, Utilisateur utilisateur) {
        Utilisateur util = findById(id);
        util.setNom(utilisateur.getNom());
        util.setPrenom(utilisateur.getPrenom());
        util.setMail(utilisateur.getMail());
        util.setPassword(utilisateur.getPassword());
        util.setUsername(utilisateur.getUsername());
        utilisateurRepository.save(util);
        return util;
    }

    public void delete(int id) {
        utilisateurRepository.delete(findById(id));
    }
}
