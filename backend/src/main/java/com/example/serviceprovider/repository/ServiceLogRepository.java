package com.example.serviceprovider.repository;

import com.example.serviceprovider.entity.ServiceLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ServiceLogRepository extends JpaRepository<ServiceLog, Long> {
    Optional<ServiceLog> findByAppointmentId(Long appointmentId);
}
