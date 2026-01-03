package com.example.serviceprovider.dto;

import com.example.serviceprovider.entity.Appointment;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class AppointmentDTO {
    private Long id;
    private Long clientId;
    private Long providerId;
    private String clientName;
    private String providerName;
    private LocalDateTime appointmentDate;
    private Appointment.Status status;
    private String notes;
}
