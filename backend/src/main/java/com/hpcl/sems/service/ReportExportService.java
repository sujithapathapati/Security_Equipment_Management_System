package com.hpcl.sems.service;

import com.hpcl.sems.entity.ReportHistory;
import com.hpcl.sems.repository.DamageReportRepository;
import com.hpcl.sems.repository.EquipmentAssignmentRepository;
import com.hpcl.sems.repository.EquipmentRepository;
import com.hpcl.sems.repository.MaintenanceRequestRepository;
import com.hpcl.sems.repository.ReportHistoryRepository;
import com.lowagie.text.Document;
import com.lowagie.text.DocumentException;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class ReportExportService {
    private final EquipmentRepository equipmentRepository;
    private final EquipmentAssignmentRepository assignmentRepository;
    private final MaintenanceRequestRepository maintenanceRepository;
    private final DamageReportRepository damageReportRepository;
    private final ReportHistoryRepository reportHistoryRepository;

    public ReportExportService(
        EquipmentRepository equipmentRepository,
        EquipmentAssignmentRepository assignmentRepository,
        MaintenanceRequestRepository maintenanceRepository,
        DamageReportRepository damageReportRepository,
        ReportHistoryRepository reportHistoryRepository
    ) {
        this.equipmentRepository = equipmentRepository;
        this.assignmentRepository = assignmentRepository;
        this.maintenanceRepository = maintenanceRepository;
        this.damageReportRepository = damageReportRepository;
        this.reportHistoryRepository = reportHistoryRepository;
    }

    public ResponseEntity<byte[]> export(String reportType, String format) {
        List<Map<String, Object>> rows = rows(reportType);
        byte[] content = switch (format.toLowerCase()) {
            case "pdf" -> toPdf(reportType, rows);
            case "xlsx" -> toXlsx(reportType, rows);
            default -> toCsv(rows);
        };
        String extension = format.equalsIgnoreCase("xlsx") ? "xlsx" : format.equalsIgnoreCase("pdf") ? "pdf" : "csv";
        String fileName = reportType + "-report." + extension;
        reportHistoryRepository.save(ReportHistory.builder()
            .reportType(reportType)
            .format(extension)
            .generatedBy(SecurityContextHolder.getContext().getAuthentication().getName())
            .generatedAt(LocalDateTime.now())
            .fileName(fileName)
            .build());
        return ResponseEntity.ok()
            .contentType(mediaType(extension))
            .header("Content-Disposition", "attachment; filename=\"" + fileName + "\"")
            .body(content);
    }

    public List<ReportHistory> history() {
        return reportHistoryRepository.findTop50ByOrderByGeneratedAtDesc();
    }

    private List<Map<String, Object>> rows(String reportType) {
        return switch (reportType) {
            case "assignments" -> assignmentRepository.findAll().stream()
                .map(row -> Map.<String, Object>of(
                    "assignmentId", row.getAssignmentId(),
                    "employeeId", row.getEmployeeId(),
                    "employeeName", row.getEmployeeName(),
                    "equipment", row.getEquipment().getEquipmentId(),
                    "status", row.getStatus()
                ))
                .toList();
            case "maintenance" -> maintenanceRepository.findAll().stream()
                .map(row -> Map.<String, Object>of(
                    "requestId", row.getRequestId(),
                    "equipment", row.getEquipment().getEquipmentId(),
                    "priority", row.getPriority(),
                    "status", row.getStatus(),
                    "cost", row.getCost() == null ? "" : row.getCost()
                ))
                .toList();
            case "damages" -> damageReportRepository.findAll().stream()
                .map(row -> Map.<String, Object>of(
                    "reportId", row.getReportId(),
                    "equipment", row.getEquipment().getEquipmentId(),
                    "reportedBy", row.getReportedBy(),
                    "severity", row.getSeverity(),
                    "status", row.getStatus()
                ))
                .toList();
            default -> equipmentRepository.findAll().stream()
                .map(row -> Map.<String, Object>of(
                    "equipmentId", row.getEquipmentId(),
                    "name", row.getName(),
                    "category", row.getCategory().getName(),
                    "status", row.getStatus(),
                    "location", row.getLocation() == null ? "" : row.getLocation(),
                    "quantity", row.getQuantity()
                ))
                .toList();
        };
    }

    private byte[] toCsv(List<Map<String, Object>> rows) {
        if (rows.isEmpty()) {
            return "No records\n".getBytes(StandardCharsets.UTF_8);
        }
        List<String> headers = rows.get(0).keySet().stream().toList();
        StringBuilder csv = new StringBuilder(String.join(",", headers)).append('\n');
        for (Map<String, Object> row : rows) {
            csv.append(headers.stream()
                    .map(header -> "\"" + String.valueOf(row.getOrDefault(header, "")).replace("\"", "\"\"") + "\"")
                    .reduce((left, right) -> left + "," + right)
                    .orElse(""))
                .append('\n');
        }
        return csv.toString().getBytes(StandardCharsets.UTF_8);
    }

    private byte[] toPdf(String title, List<Map<String, Object>> rows) {
        try {
            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
            Document document = new Document();
            PdfWriter.getInstance(document, outputStream);
            document.open();
            document.add(new Paragraph("HPCL SEMS - " + title.toUpperCase() + " REPORT"));
            document.add(new Paragraph("Generated: " + LocalDateTime.now()));
            document.add(new Paragraph(" "));
            for (Map<String, Object> row : rows) {
                document.add(new Paragraph(row.toString()));
            }
            document.close();
            return outputStream.toByteArray();
        } catch (DocumentException exception) {
            throw new IllegalStateException("Could not create PDF", exception);
        }
    }

    private byte[] toXlsx(String title, List<Map<String, Object>> rows) {
        try (Workbook workbook = new XSSFWorkbook(); ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            var sheet = workbook.createSheet(title);
            if (!rows.isEmpty()) {
                List<String> headers = rows.get(0).keySet().stream().toList();
                Row headerRow = sheet.createRow(0);
                for (int column = 0; column < headers.size(); column++) {
                    headerRow.createCell(column).setCellValue(headers.get(column));
                }
                for (int index = 0; index < rows.size(); index++) {
                    Row row = sheet.createRow(index + 1);
                    for (int column = 0; column < headers.size(); column++) {
                        row.createCell(column).setCellValue(String.valueOf(rows.get(index).getOrDefault(headers.get(column), "")));
                    }
                }
            }
            workbook.write(outputStream);
            return outputStream.toByteArray();
        } catch (Exception exception) {
            throw new IllegalStateException("Could not create XLSX", exception);
        }
    }

    private MediaType mediaType(String extension) {
        return switch (extension) {
            case "pdf" -> MediaType.APPLICATION_PDF;
            case "xlsx" -> MediaType.parseMediaType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
            default -> MediaType.parseMediaType("text/csv");
        };
    }
}
