package com.example.serviceprovider.controller;

import com.example.serviceprovider.entity.ServiceProvider;
import com.example.serviceprovider.service.ServiceProviderService;
import com.example.serviceprovider.entity.User;
import com.example.serviceprovider.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/providers")
@CrossOrigin(origins = "*")
public class ServiceProviderController {

    @Autowired
    private ServiceProviderService providerService;

    @Autowired
    private UserRepository userRepository;

    private User getAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public List<ServiceProvider> getAllProviders() {
        return providerService.getAllProviders(getAuthenticatedUser());
    }

    @GetMapping("/{id}")
    public ServiceProvider getProvider(@NonNull @PathVariable Long id) {
        return providerService.getProviderById(id).orElseThrow(() -> new RuntimeException("Provider not found"));
    }

    @PostMapping
    public ServiceProvider createProvider(@NonNull @RequestBody ServiceProvider provider) {
        provider.setUser(getAuthenticatedUser());
        return providerService.createProvider(provider);
    }

    @PutMapping("/{id}")
    public ServiceProvider updateProvider(@NonNull @PathVariable Long id,
            @NonNull @RequestBody ServiceProvider provider) {
        return providerService.updateProvider(id, provider);
    }

    @DeleteMapping("/{id}")
    public void deleteProvider(@NonNull @PathVariable Long id) {
        providerService.deleteProvider(id);
    }
}
