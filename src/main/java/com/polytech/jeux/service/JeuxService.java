package com.polytech.jeux.service;

import com.polytech.jeux.entity.Jeux;
import com.polytech.jeux.repository.JeuxRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.crossstore.ChangeSetPersister.NotFoundException;

import java.util.List;


@Service
@Transactional
public class JeuxService {
    @Autowired
    private JeuxRepository jeuxRepository;

    public Jeux add(Jeux jeux) {
        return jeuxRepository.save(jeux);
    }

    public Jeux findById(int id) throws NotFoundException {
        Jeux jeux = jeuxRepository.findById(id).orElse(null);
        if (jeux == null) {
            throw new NotFoundException();
        }
        return jeux;
    }

    public List<Jeux> findAll() {
        return jeuxRepository.findAll();
    }

    public void update(Jeux jeux) {
        jeuxRepository.save(jeux);
    }

    public void delete(Jeux jeux) {
        jeuxRepository.delete(jeux);
    }
}
