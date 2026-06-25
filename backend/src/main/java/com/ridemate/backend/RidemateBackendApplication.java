package com.ridemate.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;
@EnableScheduling
@SpringBootApplication
public class RidemateBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(RidemateBackendApplication.class, args);
	}
}
