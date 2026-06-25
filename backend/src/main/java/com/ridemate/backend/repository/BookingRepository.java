package com.ridemate.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ridemate.backend.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {
	List<Booking> findByPassengerId(Long passengerId);
}