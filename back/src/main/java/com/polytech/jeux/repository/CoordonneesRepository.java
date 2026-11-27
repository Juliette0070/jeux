package com.polytech.jeux.repository;

import com.polytech.jeux.entity.Coordonnees;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CoordonneesRepository extends JpaRepository<Coordonnees, Integer> {
}
