package com.example.serviceprovider.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class ServiceLogDTO {
    private Long id;
    private Long appointmentId;
    private String details;
    private LocalDateTime createdAt;
}
