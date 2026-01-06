package com.example.serviceprovider.controller;

import com.example.serviceprovider.entity.Appointment;
import com.example.serviceprovider.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentService.getAllAppointments();
    }

    @PostMapping
    public Appointment createAppointment(@NonNull @RequestBody Appointment appointment) {
        return appointmentService.createAppointment(appointment);
    }

    @PutMapping("/{id}/status")
    public Appointment updateStatus(@NonNull @PathVariable Long id, @NonNull @RequestParam Appointment.Status status) {
        return appointmentService.updateStatus(id, status);
    }
}
