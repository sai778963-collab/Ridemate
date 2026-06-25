package com.ridemate.backend.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.ridemate.backend.entity.Ride;
import com.ridemate.backend.repository.RideRepository;

@Service
public class ExpiredRideCleaner {

    private final RideRepository rideRepository;

    public ExpiredRideCleaner(RideRepository rideRepository) {
        this.rideRepository = rideRepository;
    }

    @Scheduled(fixedRate = 60000)
    public void deleteExpiredRides() {
        LocalDate today = LocalDate.now();
        LocalTime now = LocalTime.now();

        List<Ride> expiredRides =
                rideRepository.findByTravelDateBeforeOrTravelDateAndTravelTimeBefore(
                        today,
                        today,
                        now
                );

        if (!expiredRides.isEmpty()) {
            rideRepository.deleteAll(expiredRides);
            System.out.println("Deleted expired rides: " + expiredRides.size());
        }
    }
}