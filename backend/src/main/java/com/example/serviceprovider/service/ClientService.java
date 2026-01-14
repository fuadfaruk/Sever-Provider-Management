package com.example.serviceprovider.service;

import com.example.serviceprovider.entity.Client;
import com.example.serviceprovider.entity.User;
import com.example.serviceprovider.repository.ClientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ClientService {

    @Autowired
    private ClientRepository clientRepository;

    public List<Client> getAllClients(User user) {
        return clientRepository.findByUser(user);
    }

    public Optional<Client> getClientById(@NonNull Long id) {
        return clientRepository.findById(id);
    }

    public Client createClient(@NonNull Client client) {
        return clientRepository.save(client);
    }

    public Client updateClient(@NonNull Long id, @NonNull Client clientDetails) {
        Client client = clientRepository.findById(id).orElseThrow(() -> new RuntimeException("Client not found"));
        client.setName(clientDetails.getName());
        client.setContactInfo(clientDetails.getContactInfo());
        client.setAddress(clientDetails.getAddress());
        client.setStatus(clientDetails.getStatus());
        return clientRepository.save(client);
    }

    public void deleteClient(@NonNull Long id) {
        clientRepository.deleteById(id);
    }
}
