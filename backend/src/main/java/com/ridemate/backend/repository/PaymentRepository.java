package com.ridemate.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ridemate.backend.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByUserIdOrderByPaymentDateTimeDesc(Long userId);
    List<Payment> findByBookingPassengerIdOrderByPaymentDateTimeDesc(Long userId);
}
