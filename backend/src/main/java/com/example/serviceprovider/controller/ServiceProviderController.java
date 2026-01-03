package com.example.serviceprovider.controller;

import com.example.serviceprovider.entity.ServiceProvider;
import com.example.serviceprovider.service.ServiceProviderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/providers")
@CrossOrigin(origins = "*")
public class ServiceProviderController {

    @Autowired
    private ServiceProviderService providerService;

    @GetMapping
    public List<ServiceProvider> getAllProviders() {
        return providerService.getAllProviders();
    }

    @GetMapping("/{id}")
    public ServiceProvider getProvider(@PathVariable Long id) {
        return providerService.getProviderById(id).orElseThrow(() -> new RuntimeException("Provider not found"));
    }

    @PostMapping
    public ServiceProvider createProvider(@RequestBody ServiceProvider provider) {
        return providerService.createProvider(provider);
    }

    @PutMapping("/{id}")
    public ServiceProvider updateProvider(@PathVariable Long id, @RequestBody ServiceProvider provider) {
        return providerService.updateProvider(id, provider);
    }

    @DeleteMapping("/{id}")
    public void deleteProvider(@PathVariable Long id) {
        providerService.deleteProvider(id);
    }
}
