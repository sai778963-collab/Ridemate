package com.ridemate.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.ridemate.backend.entity.Ride;
import com.ridemate.backend.entity.RideStatus;
import com.ridemate.backend.entity.User;
import com.ridemate.backend.repository.RideRepository;
import com.ridemate.backend.repository.UserRepository;

@Service
public class RideService {

    private final RideRepository repo;
    private final UserRepository userRepository;

    public RideService(RideRepository repo, UserRepository userRepository) {
        this.repo = repo;
        this.userRepository = userRepository;
    }

    public Ride createRide(Ride ride) {
        Long userId = ride.getRider().getId();

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ride.setRider(user);
        ride.setStatus(RideStatus.OPEN);

        return repo.save(ride);
    }

    public List<Ride> getAllRides() {
        return repo.findAll();
    }

    public Ride getRideById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public void deleteRide(Long id) {
        repo.deleteById(id);
    }

    public List<Ride> getRidesBySource(String source) {
        return repo.findBySourceContainingIgnoreCase(source);
    }

    public List<Ride> getRidesByDestination(String destination) {
        return repo.findByDestinationContainingIgnoreCase(destination);
    }

    public List<Ride> searchRides(String source, String destination) {
        return repo.findBySourceContainingIgnoreCaseAndDestinationContainingIgnoreCase(
                source,
                destination
        );
    }

    public List<Ride> getRidesByRider(Long riderId) {
        return repo.findByRiderId(riderId);
    }
}