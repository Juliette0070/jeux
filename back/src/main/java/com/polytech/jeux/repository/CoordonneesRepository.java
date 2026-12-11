package com.polytech.jeux.repository;

import com.polytech.jeux.entity.Coordonnees;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;


public interface CoordonneesRepository extends JpaRepository<Coordonnees, Integer> {
    @Query("SELECT c FROM Coordonnees c WHERE c.jeux_id = :jeuxId")
    Coordonnees findByJeuxId(@Param("jeuxId") int jeuxId);
}
