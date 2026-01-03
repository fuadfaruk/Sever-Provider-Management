package com.example.serviceprovider.dto;

import com.example.serviceprovider.entity.Client;
import lombok.Data;

@Data
public class ClientDTO {
    private Long id;
    private String name;
    private String contactInfo;
    private String address;
    private Client.Status status;
}
