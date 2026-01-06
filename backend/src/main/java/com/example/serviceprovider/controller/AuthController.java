package com.example.serviceprovider.controller;

import com.example.serviceprovider.config.JwtUtils;
import com.example.serviceprovider.dto.AuthResponse;
import com.example.serviceprovider.dto.LoginRequest;
import com.example.serviceprovider.entity.User;
import com.example.serviceprovider.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@NonNull @RequestBody User user) {
        System.out.println("DEBUG: Entering registerUser method");
        try {
            System.out.println("Registration request for: " + user.getUsername());

            if (user.getUsername() == null || user.getUsername().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(java.util.Map.of("error", "Username is required"));
            }
            if (user.getPassword() == null || user.getPassword().trim().isEmpty()) {
                return ResponseEntity.badRequest().body(java.util.Map.of("error", "Password is required"));
            }

            if (userRepository.findByUsername(user.getUsername()).isPresent()) {
                return ResponseEntity.badRequest().body(java.util.Map.of("error", "Error: Username is already taken!"));
            }

            User newUser = new User();
            newUser.setUsername(user.getUsername());
            newUser.setPassword(passwordEncoder.encode(user.getPassword()));

            // Ensure a role is set
            if (user.getRole() != null) {
                newUser.setRole(user.getRole());
            } else {
                newUser.setRole(User.Role.STAFF);
            }

            System.out.println("Attempting to save new user: " + newUser.getUsername());
            User savedUser = userRepository.save(newUser);
            System.out.println("User saved successfully. ID: " + savedUser.getId());
            System.out.println("Saved Username: " + savedUser.getUsername());
            System.out.println("Saved Role: " + savedUser.getRole());

            java.util.Map<String, Object> response = new java.util.HashMap<>();
            response.put("id", savedUser.getId());
            response.put("username", savedUser.getUsername());
            response.put("role", savedUser.getRole() != null ? savedUser.getRole().name() : "null");

            System.out.println("Response map built successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            System.err.println("Registration error. Type: " + e.getClass().getName());
            System.err.println("Message: " + e.getMessage());
            e.printStackTrace();

            String errorMsg = "Internal Server Error: "
                    + (e.getMessage() != null ? e.getMessage() : e.getClass().getSimpleName());
            return ResponseEntity.status(500).body(java.util.Map.of("error", errorMsg));
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));

            SecurityContextHolder.getContext().setAuthentication(authentication);
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();

            // Fetch the user entity to get the role (or extract from authorities)
            User user = userRepository.findByUsername(userDetails.getUsername()).orElseThrow();

            String jwt = jwtUtils.generateToken(userDetails.getUsername(), user.getRole().name());

            return ResponseEntity.ok(new AuthResponse(jwt, user.getRole().name(), user.getUsername()));
        } catch (Exception e) {
            return ResponseEntity.status(401).body("Invalid credentials");
        }
    }
}
