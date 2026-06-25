package com.ridemate.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ridemate.backend.entity.Booking;
import com.ridemate.backend.entity.Ride;
import com.ridemate.backend.entity.RideStatus;
import com.ridemate.backend.entity.User;
import com.ridemate.backend.repository.BookingRepository;
import com.ridemate.backend.repository.RideRepository;
import com.ridemate.backend.repository.UserRepository;

@Service
public class BookingService {

    private final BookingRepository bookingRepo;
    private final UserRepository userRepo;
    private final RideRepository rideRepo;

    public BookingService(BookingRepository bookingRepo, UserRepository userRepo, RideRepository rideRepo) {
        this.bookingRepo = bookingRepo;
        this.userRepo = userRepo;
        this.rideRepo = rideRepo;
    }

    public Booking bookRide(Long userId, Long rideId, Integer seatsBooked) {

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Ride ride = rideRepo.findById(rideId)
                .orElseThrow(() -> new RuntimeException("Ride not found"));

        if (ride.getSeatsAvailable() < seatsBooked) {
            throw new RuntimeException("Not enough seats available");
        }

        ride.setSeatsAvailable(ride.getSeatsAvailable() - seatsBooked);

        if (ride.getSeatsAvailable() == 0) {
        	ride.setStatus(RideStatus.FULL);
        }

        rideRepo.save(ride);

        Booking booking = new Booking();
        booking.setPassenger(user);
        booking.setRide(ride);
        booking.setSeatsBooked(seatsBooked);
        booking.setBookingStatus("PENDING_PAYMENT");

        return bookingRepo.save(booking);
    }
    public List<Booking> getBookingsByUser(Long userId) {
        return bookingRepo.findByPassengerId(userId);
    }
    public void cancelBooking(Long bookingId) {

        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        Ride ride = booking.getRide();

        ride.setSeatsAvailable(
                ride.getSeatsAvailable() + booking.getSeatsBooked());
        
        if (ride.getSeatsAvailable() > 0) {
        	ride.setStatus(RideStatus.OPEN);
        }

        
        rideRepo.save(ride);

        bookingRepo.delete(booking);
    }
}
