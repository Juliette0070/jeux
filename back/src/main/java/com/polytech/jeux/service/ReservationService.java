package com.polytech.jeux.service;

import com.polytech.jeux.dto.ReservationDTO;
import com.polytech.jeux.entity.Reservation;
import com.polytech.jeux.mapper.ReservationMapper;
import com.polytech.jeux.repository.JeuxRepository;
import com.polytech.jeux.repository.ReservationRepository;
import com.polytech.jeux.repository.UtilisateurRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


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

    public ReservationDTO add(ReservationDTO dto) throws NotFoundException {
        if (utilisateurRepository.findById(dto.utilisateur_id()).isEmpty()) {
            throw new NotFoundException();
        }
        if (jeuxRepository.findById(dto.jeux_id()).isEmpty()) {
            throw new NotFoundException();
        }

        Reservation entity = reservationMapper.toEntity(dto);
        entity.setId(0);
        Reservation saved = reservationRepository.save(entity);
        return reservationMapper.toDto(saved);
    }

    public ReservationDTO findById(int id) throws NotFoundException {
        Optional<Reservation> opt = reservationRepository.findById(id);
        if (opt.isEmpty()) {
            throw new NotFoundException();
        }
        return reservationMapper.toDto(opt.get());
    }

    public List<ReservationDTO> findAll() {
        List<Reservation> list = reservationRepository.findAll();
        List<ReservationDTO> result = new ArrayList<>();

        for (Reservation r : list) {
            result.add(reservationMapper.toDto(r));
        }

        return result;
    }

    public ReservationDTO update(int id, ReservationDTO dto) throws NotFoundException {
        Optional<Reservation> opt = reservationRepository.findById(id);
        if (opt.isEmpty()) {
            throw new NotFoundException();
        }
        if (utilisateurRepository.findById(dto.utilisateur_id()).isEmpty()) {
            throw new NotFoundException();
        }
        if (jeuxRepository.findById(dto.jeux_id()).isEmpty()) {
            throw new NotFoundException();
        }

        Reservation entity = opt.get();
        entity.setUtilisateur_id(dto.utilisateur_id());
        entity.setJeux_id(dto.jeux_id());
        entity.setReservation(dto.reservation());
        entity.setDate_debut(dto.date_debut());
        entity.setDate_fin(dto.date_fin());

        Reservation updated = reservationRepository.save(entity);
        return reservationMapper.toDto(updated);
    }

    public void delete(int id) throws NotFoundException {
        Optional<Reservation> opt = reservationRepository.findById(id);
        if (opt.isEmpty()) {
            throw new NotFoundException();
        }
        reservationRepository.delete(opt.get());
    }
}
