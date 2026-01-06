package com.example.serviceprovider.controller;

import com.example.serviceprovider.entity.ServiceLog;
import com.example.serviceprovider.service.ServiceLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/logs")
@CrossOrigin(origins = "*")
public class ServiceLogController {

    @Autowired
    private ServiceLogService logService;

    @GetMapping("/appointment/{appointmentId}")
    public ServiceLog getLog(@NonNull @PathVariable Long appointmentId) {
        return logService.getLogByAppointmentId(appointmentId)
                .orElseThrow(() -> new RuntimeException("Log not found"));
    }

    @PostMapping
    public ServiceLog createLog(@NonNull @RequestBody ServiceLog log) {
        return logService.createLog(log);
    }
}
