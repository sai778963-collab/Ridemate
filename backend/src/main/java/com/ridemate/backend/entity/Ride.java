package com.ridemate.backend.entity;

import java.time.LocalDate;
import java.time.LocalTime;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Ride {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String source;
    private String destination;
    
    @Enumerated(EnumType.STRING)
    private RideStatus status;
    
	private LocalDate travelDate;
    private LocalTime travelTime;

    private Integer seatsAvailable;
    private Double costPerPerson;

    @JsonIgnoreProperties({"password"})
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User rider;

    public Ride() {}
    

    public RideStatus getStatus() {
        return status;
    }

    public void setStatus(RideStatus status) {
        this.status = status;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public LocalDate getTravelDate() { return travelDate; }
    public void setTravelDate(LocalDate travelDate) { this.travelDate = travelDate; }

    public LocalTime getTravelTime() { return travelTime; }
    public void setTravelTime(LocalTime travelTime) { this.travelTime = travelTime; }

    public Integer getSeatsAvailable() { 
    	return seatsAvailable; 
    	}
    public void setSeatsAvailable(Integer seatsAvailable) { 
    	this.seatsAvailable = seatsAvailable; 
    	}

    public Double getCostPerPerson() { 
    	return costPerPerson; 
    	}
    public void setCostPerPerson(Double costPerPerson) { 
    	this.costPerPerson = costPerPerson; 
    	}

    public User getRider() {
        return rider;
    }

    public void setRider(User rider) {
        this.rider = rider;
    }
}