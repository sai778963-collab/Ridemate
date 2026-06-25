package com.ridemate.backend.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.ridemate.backend.dto.PaymentRequest;
import com.ridemate.backend.entity.Booking;
import com.ridemate.backend.entity.Payment;
import com.ridemate.backend.entity.PaymentStatus;
import com.ridemate.backend.repository.BookingRepository;
import com.ridemate.backend.repository.PaymentRepository;

@Service
public class PaymentService {

    private static final DateTimeFormatter TRANSACTION_TIME_FORMAT =
            DateTimeFormatter.ofPattern("yyyyMMddHHmm");

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;

    public PaymentService(PaymentRepository paymentRepository, BookingRepository bookingRepository) {
        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
    }

    public Payment createPayment(PaymentRequest request) {
        if (request.getBookingId() == null) {
            throw new RuntimeException("Booking id is required");
        }

        if (request.getAmount() == null || request.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Valid amount is required");
        }

        if (request.getPaymentMethod() == null || request.getPaymentMethod().trim().isEmpty()) {
            throw new RuntimeException("Payment method is required");
        }

        Booking booking = bookingRepository.findById(request.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        if (request.getUserId() != null && !request.getUserId().equals(booking.getPassenger().getId())) {
            throw new RuntimeException("Payment user does not match booking passenger");
        }

        booking.setBookingStatus("CONFIRMED");
        bookingRepository.save(booking);

        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setUser(booking.getPassenger());
        payment.setAmount(request.getAmount());
        payment.setPaymentMethod(request.getPaymentMethod().trim());
        payment.setPaymentStatus(PaymentStatus.SUCCESS);
        payment.setTransactionId(generateTransactionId());
        payment.setPaymentDateTime(LocalDateTime.now());

        return paymentRepository.save(payment);
    }

    public List<Payment> getPaymentsByUser(Long userId) {
        return paymentRepository.findByUserIdOrderByPaymentDateTimeDesc(userId);
    }

    public Payment getPaymentById(Long id) {
        return paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found"));
    }

    private String generateTransactionId() {
        String timePart = LocalDateTime.now().format(TRANSACTION_TIME_FORMAT);
        String randomPart = UUID.randomUUID()
                .toString()
                .replace("-", "")
                .substring(0, 4)
                .toUpperCase();

        return "TXN" + timePart + randomPart;
    }
}
