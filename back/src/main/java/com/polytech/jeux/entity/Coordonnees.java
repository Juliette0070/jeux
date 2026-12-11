package com.polytech.jeux.entity;

import jakarta.persistence.*;

@Entity
@Table(name="coordonnees")
public class Coordonnees {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String latitude;
    private String longitude;
    private int jeux_id;

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public int getJeux_id() {
        return jeux_id;
    }

    public void setJeux_id(int jeux_id) {
        this.jeux_id = jeux_id;
    }

    public String getLatitude() {
        return latitude;
    }

    public void setLatitude(String latitude) {
        this.latitude = latitude;
    }

    public String getLongitude() {
        return longitude;
    }

    public void setLongitude(String longitude) {
        this.longitude = longitude;
    }
}
