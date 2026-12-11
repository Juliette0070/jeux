package com.polytech.jeux.controller;

import com.polytech.jeux.entity.Reservation;
import com.polytech.jeux.service.ReservationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.crossstore.ChangeSetPersister;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/reservations")
public class ReservationController {
    @Autowired
    private ReservationService reservationService;

    @GetMapping
    public List<Reservation> getReservations() {
        return reservationService.findAll();
    }

    @GetMapping("/{id}")
    public Reservation getReservation(@PathVariable int id) throws ChangeSetPersister.NotFoundException {
        return reservationService.findById(id);
    }

    @PostMapping
    public Reservation createReservation(@RequestBody Reservation reservation) {
        return reservationService.save(reservation);
    }

    @PutMapping("/{id}")
    public Reservation updateReservation(@PathVariable int id, @RequestBody Reservation utilisateur) {
        return utilisateurService.update(id, utilisateur);
    }

    @DeleteMapping("/{id}")
    public void deleteUtilisateur(@PathVariable int id) throws ChangeSetPersister.NotFoundException {
        utilisateurService.delete(id);
    }