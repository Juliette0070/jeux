package com.polytech.jeux.service;

import com.polytech.jeux.dto.UtilisateurDTO;
import com.polytech.jeux.entity.Utilisateur;
import com.polytech.jeux.mapper.UtilisateurMapper;
import com.polytech.jeux.repository.UtilisateurRepository;
import org.apache.coyote.BadRequestException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class UtilisateurService {
    @Autowired //baeldung
    private UtilisateurRepository utilisateurRepository;
    @Autowired
    private UtilisateurMapper utilisateurMapper;

    public UtilisateurDTO add(UtilisateurDTO utilisateurDTO) {
        Utilisateur utilisateur = utilisateurMapper.toEntity(utilisateurDTO);
        Utilisateur utilisateurSaved = utilisateurRepository.save(utilisateur);
        return utilisateurMapper.toDto(utilisateurSaved);
    }

    public UtilisateurDTO findById(int id) throws NotFoundException {
        Optional<Utilisateur> utilisateurOptional = utilisateurRepository.findById(id);
        if (utilisateurOptional.isEmpty()) {
            throw new NotFoundException();
        }
        return utilisateurMapper.toDto(utilisateurOptional.get());
    }

    public List<UtilisateurDTO> findAll() {
        List<Utilisateur> utilisateurs = utilisateurRepository.findAll();
        List<UtilisateurDTO> utilisateurListDto = new ArrayList<>();

        for (Utilisateur utilisateur : utilisateurs) {
            utilisateurListDto.add(utilisateurMapper.toDto(utilisateur));
        }
        return utilisateurListDto;
    }

    public UtilisateurDTO update(int id, UtilisateurDTO utilisateurDTO) {
        Optional<Utilisateur> utilisateurOptional = utilisateurRepository.findById(id);
        if  (utilisateurOptional.isEmpty()) {
            throw new RuntimeException();
        }
        Utilisateur utilisateur = utilisateurOptional.get();
        utilisateur.setNom(utilisateurDTO.nom());
        utilisateur.setPrenom(utilisateurDTO.prenom());
        utilisateur.setMail(utilisateurDTO.mail());
        utilisateur.setPassword(utilisateurDTO.password());
        utilisateur.setUsername(utilisateurDTO.username());
        Utilisateur utilisateurUpdated = utilisateurRepository.save(utilisateur);
        return utilisateurMapper.toDto(utilisateurUpdated);
    }

    public void delete(int id) throws NotFoundException {
        Optional<Utilisateur> utilisateurOptional = utilisateurRepository.findById(id);
        if (utilisateurOptional.isEmpty()) {
            throw new NotFoundException();
        }
        utilisateurRepository.delete(utilisateurOptional.get());
    }

    public UtilisateurDTO login(UtilisateurDTO utilisateurDTO) {
        /*if (utilisateurDTO.username() == null || utilisateurDTO.password() == null) {
            throw new BadRequestException();
        }*/
        Utilisateur utilisateur = utilisateurRepository.findByUsername(utilisateurDTO.username())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Identifiants incorrects"));
        if (!utilisateurDTO.password().equals(utilisateur.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Identifiants incorrects");
        }
        return new UtilisateurDTO(utilisateur.getId(), utilisateur.getPrenom(), utilisateur.getNom(), utilisateur.getMail(), null, utilisateur.getUsername());
    }
}
