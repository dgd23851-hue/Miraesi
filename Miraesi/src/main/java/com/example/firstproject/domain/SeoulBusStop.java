package com.example.firstproject.domain;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "seoul_bus_stops")
public class SeoulBusStop {

    @Id
    @Column(name = "stop_id", length = 16, nullable = false)
    private String stopId;

    @Column(name = "stop_name", length = 100, nullable = false)
    private String stopName;

    @Column(name = "ars_id", length = 5, nullable = false)
    private String arsId;

    @Column(name = "lon", precision = 10, scale = 7, nullable = false)
    private BigDecimal lon;

    @Column(name = "lat", precision = 10, scale = 7, nullable = false)
    private BigDecimal lat;

    @Column(name = "sttn_type")
    private Integer sttnType;

    @Column(name = "src_updated")
    private LocalDate srcUpdated;

    public SeoulBusStop() {}

    // getters & setters
    public String getStopId() { return stopId; }
    public void setStopId(String stopId) { this.stopId = stopId; }
    public String getStopName() { return stopName; }
    public void setStopName(String stopName) { this.stopName = stopName; }
    public String getArsId() { return arsId; }
    public void setArsId(String arsId) { this.arsId = arsId; }
    public BigDecimal getLon() { return lon; }
    public void setLon(BigDecimal lon) { this.lon = lon; }
    public BigDecimal getLat() { return lat; }
    public void setLat(BigDecimal lat) { this.lat = lat; }
    public Integer getSttnType() { return sttnType; }
    public void setSttnType(Integer sttnType) { this.sttnType = sttnType; }
    public LocalDate getSrcUpdated() { return srcUpdated; }
    public void setSrcUpdated(LocalDate srcUpdated) { this.srcUpdated = srcUpdated; }
}
