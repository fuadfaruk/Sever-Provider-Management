package com.example.serviceprovider.controller;

import com.example.serviceprovider.entity.Client;
import com.example.serviceprovider.entity.User;
import com.example.serviceprovider.service.ClientService;
import com.example.serviceprovider.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/clients")
@CrossOrigin(origins = "*")
public class ClientController {

    @Autowired
    private ClientService clientService;

    @Autowired
    private UserRepository userRepository;

    private User getAuthenticatedUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String username = authentication.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public List<Client> getAllClients() {
        return clientService.getAllClients(getAuthenticatedUser());
    }

    @GetMapping("/{id}")
    public Client getClient(@NonNull @PathVariable Long id) {
        return clientService.getClientById(id).orElseThrow(() -> new RuntimeException("Client not found"));
    }

    @PostMapping
    public Client createClient(@NonNull @RequestBody Client client) {
        client.setUser(getAuthenticatedUser());
        return clientService.createClient(client);
    }

    @PutMapping("/{id}")
    public Client updateClient(@NonNull @PathVariable Long id, @NonNull @RequestBody Client client) {
        return clientService.updateClient(id, client);
    }

    @DeleteMapping("/{id}")
    public void deleteClient(@NonNull @PathVariable Long id) {
        clientService.deleteClient(id);
    }
}
