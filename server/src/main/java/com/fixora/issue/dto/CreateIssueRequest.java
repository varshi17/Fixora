package com.fixora.issue.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreateIssueRequest {

    @NotBlank(message = "Category is required")
    private String category;

    private String subcategory;
    private String customOtherText;
    private String title;

    @NotBlank(message = "Description is required")
    @Size(min = 20, message = "Description must contain at least 20 characters")
    private String description;

    private List<String> photos;
    private String photoUrl;
    private List<String> additionalPhotos;

    @NotBlank(message = "Location address is required")
    private String address;

    private String ward;
    private String panchayat;
    private String mandal;
    private String street;
    private String landmark;
    private String locationInstructions;

    @NotNull(message = "Latitude coordinate is required")
    private Double lat;

    @NotNull(message = "Longitude coordinate is required")
    private Double lng;

    private Double aiConfidence;
    private String aiPriority;
}
