package com.example.serviceprovider.service;

import com.example.serviceprovider.entity.Appointment;
import com.example.serviceprovider.entity.ServiceLog;
import com.example.serviceprovider.repository.AppointmentRepository;
import com.example.serviceprovider.repository.ServiceLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class ServiceLogService {

    @Autowired
    private ServiceLogRepository logRepository;

    @Autowired
    private AppointmentRepository appointmentRepository;

    public Optional<ServiceLog> getLogByAppointmentId(Long appointmentId) {
        return logRepository.findByAppointmentId(appointmentId);
    }

    public ServiceLog createLog(ServiceLog log) {
        if (log.getAppointment() != null && log.getAppointment().getId() != null) {
            Appointment appointment = appointmentRepository.findById(log.getAppointment().getId())
                    .orElseThrow(() -> new RuntimeException("Appointment not found"));
            log.setAppointment(appointment);
        }
        return logRepository.save(log);
    }
}
