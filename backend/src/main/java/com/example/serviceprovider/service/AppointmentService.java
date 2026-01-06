package com.example.serviceprovider.service;

import com.example.serviceprovider.entity.Appointment;
import com.example.serviceprovider.entity.Client;
import com.example.serviceprovider.entity.ServiceProvider;
import com.example.serviceprovider.repository.AppointmentRepository;
import com.example.serviceprovider.repository.ClientRepository;
import com.example.serviceprovider.repository.ServiceProviderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private ClientRepository clientRepository;

    @Autowired
    private ServiceProviderRepository providerRepository;

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Appointment createAppointment(@NonNull Appointment appointment) {
        // Validate client and provider exist
        if (appointment.getClient() != null) {
            Long clientId = appointment.getClient().getId();
            if (clientId != null) {
                Client client = clientRepository.findById(clientId)
                        .orElseThrow(() -> new RuntimeException("Client not found"));
                appointment.setClient(client);
            }
        }
        if (appointment.getProvider() != null) {
            Long providerId = appointment.getProvider().getId();
            if (providerId != null) {
                ServiceProvider provider = providerRepository.findById(providerId)
                        .orElseThrow(() -> new RuntimeException("Provider not found"));
                appointment.setProvider(provider);
            }
        }
        return appointmentRepository.save(appointment);
    }

    public Appointment updateStatus(@NonNull Long id, @NonNull Appointment.Status status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
        appointment.setStatus(status);
        return appointmentRepository.save(appointment);
    }
}
