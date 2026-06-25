package com.ridemate.backend.repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ridemate.backend.entity.Ride;

public interface RideRepository extends JpaRepository<Ride, Long> {

    List<Ride> findBySourceContainingIgnoreCase(String source);

    List<Ride> findByDestinationContainingIgnoreCase(String destination);

    List<Ride> findBySourceContainingIgnoreCaseAndDestinationContainingIgnoreCase(
            String source,
            String destination
    );

    List<Ride> findByRiderId(Long riderId);

    List<Ride> findByTravelDateBeforeOrTravelDateAndTravelTimeBefore(
            LocalDate date,
            LocalDate sameDate,
            LocalTime time
    );
}