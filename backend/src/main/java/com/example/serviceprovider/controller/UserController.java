package com.example.serviceprovider.controller;

import com.example.serviceprovider.entity.User;
import com.example.serviceprovider.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*") // Allow frontend to access
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public User register(@NonNull @RequestBody User user) {
        return userService.createUser(user);
    }

    // Login would typically be handled by Spring Security,
    // but adding a dummy endpoint if needed for custom logic or token generation
    // later.
}
