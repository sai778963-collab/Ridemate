package com.ridemate.backend.controller;

import com.ridemate.backend.entity.Ride;
import com.ridemate.backend.service.RideService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rides")
@CrossOrigin(origins = "http://localhost:5173")
public class RideController {

    private final RideService service;

    public RideController(RideService service) {
        this.service = service;
    }

    @PostMapping("/create")
    public Ride createRide(@RequestBody Ride ride) {
        return service.createRide(ride);
    }

    @GetMapping
    public List<Ride> getAllRides() {
        return service.getAllRides();
    }
    
    @GetMapping("/rider/{riderId}")
    public List<Ride> getRidesByRider(@PathVariable Long riderId) {
        return service.getRidesByRider(riderId);
    }

    @GetMapping("/{id}")
    public Ride getRideById(@PathVariable Long id) {
    	return service.getRideById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteRide(@PathVariable Long id) {
    	service.deleteRide(id);
        return "Ride deleted successfully";
    }

    @GetMapping("/source/{source}")
    public List<Ride> getRidesBySource(@PathVariable String source) {
    	return service.getRidesBySource(source);
    }

    @GetMapping("/destination/{destination}")
    public List<Ride> getRidesByDestination(@PathVariable String destination) {
    	return service.getRidesByDestination(destination);
    }
    @GetMapping("/search")
    public List<Ride> searchRides(
            @RequestParam String source,
            @RequestParam String destination) {

        return service.searchRides(source, destination);
    }
}