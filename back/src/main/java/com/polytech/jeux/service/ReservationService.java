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
import java.time.LocalDateTime;
import java.util.Comparator;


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
        validate(dto, null);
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
        validate(dto, id);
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

    private void validate(ReservationDTO dto, Integer ignoredId) {
        if (dto.date_debut() == null || dto.date_fin() == null) {
            throw new IllegalArgumentException("Les dates de début et de fin sont obligatoires.");
        }
        if (dto.date_debut().isBefore(java.time.LocalDateTime.now())) {
            throw new IllegalArgumentException("La réservation ne peut pas commencer avant aujourd'hui.");
        }
        if (!dto.date_fin().isAfter(dto.date_debut())) {
            throw new IllegalArgumentException("La date de fin doit être après la date de début.");
        }
        if (dto.reservation() <= 0) {
            throw new IllegalArgumentException("La quantité réservée doit être supérieure à zéro.");
        }

        Optional<com.polytech.jeux.entity.Jeux> jeu = jeuxRepository.findById(dto.jeux_id());
        if (jeu.isEmpty()) {
            throw new IllegalArgumentException("Le jeu demandé est introuvable.");
        }

        List<Reservation> overlapping = reservationRepository.findOverlapping(
            dto.jeux_id(), dto.date_debut(), dto.date_fin()
        );
        int maxUsed = 0;
        List<LocalDateTime> boundaries = new ArrayList<>();
        boundaries.add(dto.date_debut());
        boundaries.add(dto.date_fin());

        for (Reservation reservation : overlapping) {
            if (ignoredId != null && reservation.getId() == ignoredId) {
                continue;
            }
            boundaries.add(reservation.getDate_debut().isBefore(dto.date_debut())
                ? dto.date_debut() : reservation.getDate_debut());
            boundaries.add(reservation.getDate_fin().isAfter(dto.date_fin())
                ? dto.date_fin() : reservation.getDate_fin());
        }

        boundaries = boundaries.stream().distinct().sorted(Comparator.naturalOrder()).toList();
        for (int i = 0; i < boundaries.size() - 1; i++) {
            LocalDateTime segmentStart = boundaries.get(i);
            LocalDateTime segmentEnd = boundaries.get(i + 1);
            int used = 0;
            for (Reservation reservation : overlapping) {
                if (ignoredId != null && reservation.getId() == ignoredId) {
                    continue;
                }
                if (reservation.getDate_debut().isBefore(segmentEnd)
                    && reservation.getDate_fin().isAfter(segmentStart)) {
                    used += reservation.getReservation();
                }
            }
            maxUsed = Math.max(maxUsed, used);
        }

        int available = jeu.get().getQuantite() - maxUsed;
        if (dto.reservation() > available) {
            throw new IllegalArgumentException(
                "Seulement " + available + " exemplaire(s) disponible(s) sur cette période."
            );
        }
    }
}
