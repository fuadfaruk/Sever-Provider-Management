package com.example.serviceprovider.service;

import com.example.serviceprovider.entity.ServiceProvider;
import com.example.serviceprovider.repository.ServiceProviderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ServiceProviderService {

    @Autowired
    private ServiceProviderRepository providerRepository;

    public List<ServiceProvider> getAllProviders() {
        return providerRepository.findAll();
    }

    public Optional<ServiceProvider> getProviderById(Long id) {
        return providerRepository.findById(id);
    }

    public ServiceProvider createProvider(ServiceProvider provider) {
        return providerRepository.save(provider);
    }

    public ServiceProvider updateProvider(Long id, ServiceProvider providerDetails) {
        ServiceProvider provider = providerRepository.findById(id).orElseThrow(() -> new RuntimeException("Provider not found"));
        provider.setName(providerDetails.getName());
        provider.setSpecialization(providerDetails.getSpecialization());
        provider.setContactInfo(providerDetails.getContactInfo());
        provider.setAvailability(providerDetails.getAvailability());
        return providerRepository.save(provider);
    }

    public void deleteProvider(Long id) {
        providerRepository.deleteById(id);
    }
}
