package com.ridemate.backend.entity;

import jakarta.persistence.*;

@Entity
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer seatsBooked;
    private String bookingStatus;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User passenger;

    @ManyToOne
    @JoinColumn(name = "ride_id")
    private Ride ride;

    public Booking() {}

    public Long getId() {
        return id;
    }

    public Integer getSeatsBooked() {
        return seatsBooked;
    }

    public String getBookingStatus() {
        return bookingStatus;
    }

    public User getPassenger() {
        return passenger;
    }

    public Ride getRide() {
        return ride;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setSeatsBooked(Integer seatsBooked) {
        this.seatsBooked = seatsBooked;
    }

    public void setBookingStatus(String bookingStatus) {
        this.bookingStatus = bookingStatus;
    }

    public void setPassenger(User passenger) {
        this.passenger = passenger;
    }

    public void setRide(Ride ride) {
        this.ride = ride;
    }
}
