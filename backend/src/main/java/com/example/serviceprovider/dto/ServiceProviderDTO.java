package com.example.serviceprovider.dto;

import lombok.Data;

@Data
public class ServiceProviderDTO {
    private Long id;
    private String name;
    private String specialization;
    private String contactInfo;
    private String availability;
}
