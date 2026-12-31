package com.polytech.jeux.controller;

import com.polytech.jeux.dto.UtilisateurDTO;
import com.polytech.jeux.entity.Utilisateur;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;
import com.polytech.jeux.service.UtilisateurService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/users")
public class UtilisateurController {

    private final UtilisateurService utilisateurService;

    public UtilisateurController(UtilisateurService utilisateurService) {
        this.utilisateurService = utilisateurService;
    }

    @GetMapping
    public ResponseEntity<List<UtilisateurDTO>> getUtilisateurs() {
        return ResponseEntity.ok(utilisateurService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<UtilisateurDTO> getById(@PathVariable int id) throws NotFoundException {
        return ResponseEntity.ok(utilisateurService.findById(id));
    }

    @PostMapping
    public ResponseEntity<UtilisateurDTO> createUtilisateur(@RequestBody UtilisateurDTO utilisateurDTO) {
        UtilisateurDTO created = utilisateurService.add(utilisateurDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PostMapping("/login")
    public ResponseEntity<UtilisateurDTO> login(@RequestBody UtilisateurDTO loginRequest) {
        return ResponseEntity.ok(utilisateurService.login(loginRequest));
    }

    @PutMapping("/{id}")
    public ResponseEntity<UtilisateurDTO> updateUtilisateur(@PathVariable int id, @RequestBody UtilisateurDTO utilisateurDTO) throws NotFoundException {
        return ResponseEntity.ok(utilisateurService.update(id, utilisateurDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUtilisateur(@PathVariable int id) throws NotFoundException {
        utilisateurService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
