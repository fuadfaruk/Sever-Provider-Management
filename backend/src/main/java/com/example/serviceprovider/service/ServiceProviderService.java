package com.example.serviceprovider.service;

import com.example.serviceprovider.entity.ServiceProvider;
import com.example.serviceprovider.entity.User;
import com.example.serviceprovider.repository.ServiceProviderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ServiceProviderService {

    @Autowired
    private ServiceProviderRepository providerRepository;

    public List<ServiceProvider> getAllProviders(User user) {
        return providerRepository.findByUser(user);
    }

    public Optional<ServiceProvider> getProviderById(@NonNull Long id) {
        return providerRepository.findById(id);
    }

    public ServiceProvider createProvider(@NonNull ServiceProvider provider) {
        return providerRepository.save(provider);
    }

    public ServiceProvider updateProvider(@NonNull Long id, @NonNull ServiceProvider providerDetails) {
        ServiceProvider provider = providerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Provider not found"));
        provider.setName(providerDetails.getName());
        provider.setSpecialization(providerDetails.getSpecialization());
        provider.setContactInfo(providerDetails.getContactInfo());
        provider.setAvailability(providerDetails.getAvailability());
        return providerRepository.save(provider);
    }

    public void deleteProvider(@NonNull Long id) {
        providerRepository.deleteById(id);
    }
}
