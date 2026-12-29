package com.polytech.jeux.controller;

import com.polytech.jeux.dto.JeuxDTO;
import com.polytech.jeux.service.JeuxService;
import org.springframework.data.crossstore.ChangeSetPersister;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/jeux")
public class JeuxController {

    private final JeuxService jeuxService;

    public JeuxController(JeuxService jeuxService) {
        this.jeuxService = jeuxService;
    }

    @GetMapping
    public ResponseEntity<List<JeuxDTO>> getAll() {
        return ResponseEntity.ok(jeuxService.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<JeuxDTO> getById(@PathVariable int id) throws ChangeSetPersister.NotFoundException {
        return ResponseEntity.ok(jeuxService.findById(id));
    }

    @PostMapping
    public ResponseEntity<JeuxDTO> create(@RequestBody JeuxDTO dto) {
        JeuxDTO created = jeuxService.add(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PutMapping("/{id}")
    public ResponseEntity<JeuxDTO> update(@PathVariable int id, @RequestBody JeuxDTO dto) throws ChangeSetPersister.NotFoundException {
        return ResponseEntity.ok(jeuxService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable int id) throws ChangeSetPersister.NotFoundException {
        jeuxService.delete(id);
        return ResponseEntity.noContent().build();
    }
}