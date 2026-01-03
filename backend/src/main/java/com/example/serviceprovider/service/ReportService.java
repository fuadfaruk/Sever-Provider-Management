package com.example.serviceprovider.service;

import com.example.serviceprovider.entity.Appointment;
import com.itextpdf.text.Document;
import com.itextpdf.text.DocumentException;
import com.itextpdf.text.Paragraph;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.List;

@Service
public class ReportService {

    @Autowired
    private AppointmentService appointmentService;

    public byte[] generateAppointmentReport() throws DocumentException {
        List<Appointment> appointments = appointmentService.getAllAppointments();
        Document document = new Document();
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        PdfWriter.getInstance(document, out);
        document.open();

        document.add(new Paragraph("Appointment Report"));
        document.add(new Paragraph("Generated on: " + java.time.LocalDateTime.now()));
        document.add(new Paragraph(" "));

        PdfPTable table = new PdfPTable(4);
        table.addCell("ID");
        table.addCell("Client");
        table.addCell("Provider");
        table.addCell("Status");

        for (Appointment appt : appointments) {
            table.addCell(appt.getId().toString());
            table.addCell(appt.getClient().getName());
            table.addCell(appt.getProvider().getName());
            table.addCell(appt.getStatus().toString());
        }

        document.add(table);
        document.close();

        return out.toByteArray();
    }
}
