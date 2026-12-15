package com.polytech.jeux.service;

import com.polytech.jeux.entity.Reservation;
import com.polytech.jeux.mapper.ReservationMapper;
import com.polytech.jeux.repository.JeuxRepository;
import com.polytech.jeux.repository.ReservationRepository;
import com.polytech.jeux.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;

import java.util.List;


@Service
@Transactional
public class ReservationService {
    @Autowired
    private ReservationRepository reservationRepository;
    @Autowired
    private UtilisateurRepository utilisateurRepository;
    @Autowired
    private JeuxRepository jeuxRepository;
    @Autowired
    private ReservationMapper reservationMapper;

    public Reservation add(Reservation reservation) {
        return reservationRepository.save(reservation);
    }

    public Reservation findById(int id) throws NotFoundException {
        Reservation reservation = reservationRepository.findById(id).orElse(null);
        if (reservation == null) {
            throw new NotFoundException();
        }
        return reservation;
    }

    public List<Reservation> findAll() {
        return reservationRepository.findAll();
    }

    public void update(Reservation reservation) {
        reservationRepository.save(reservation);
    }

    public void delete(Reservation reservation) {
        reservationRepository.delete(reservation);
    }
}
