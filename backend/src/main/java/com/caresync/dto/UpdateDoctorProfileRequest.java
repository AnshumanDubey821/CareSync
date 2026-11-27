package com.caresync.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdateDoctorProfileRequest {

    private String fullName;
    private String phoneNumber;

    @NotBlank(message = "Specialization is required")
    private String specialization;

    @NotBlank(message = "Qualifications are required")
    private String qualifications;

    @Min(value = 0, message = "Experience years cannot be negative")
    private Integer experienceYears;

    private String bio;

    private String location;

    /**
     * Optional headshot. {@code null} leaves the stored value unchanged (older clients), an empty
     * string clears it. Accepts a site-relative {@code /images/...} path or an {@code https://} URL.
     */
    @Size(max = 500, message = "Profile image URL must be at most 500 characters")
    @Pattern(regexp = "^$|^(https://|/images/)\\S+$", message = "Profile image must be an https:// URL or a /images/ path")
    private String profileImageUrl;

    @NotNull(message = "Consultation fee is required")
    @DecimalMin(value = "0.0", inclusive = true, message = "Consultation fee cannot be negative")
    private BigDecimal consultationFee;
}
