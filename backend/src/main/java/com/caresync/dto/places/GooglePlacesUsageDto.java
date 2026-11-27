package com.caresync.dto.places;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Data transfer object representing monthly Google Places API usage and cost-guard quota summary.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class GooglePlacesUsageDto {

    private String yearMonth;
    private long requestCount;
    private long textSearchCount;
    private long detailsCount;
    private long photoCount;
    private long nearbySearchCount;
    private long warningThreshold;
    private long hardLimit;
    private long remainingQuota;
    private String status; // "NORMAL", "WARNING", "HARD_LIMIT_REACHED"

    @Builder.Default
    private Map<String, SkuUsageSummaryDto> skuBreakdown = new LinkedHashMap<>();

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime createdAt;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime updatedAt;

    private String policyDisclaimer;

    public boolean isHardLimitReached() {
        return "HARD_LIMIT_REACHED".equalsIgnoreCase(status);
    }

    public boolean isWarning() {
        return "WARNING".equalsIgnoreCase(status);
    }

    public double getUsagePercentage() {
        if (hardLimit <= 0) {
            return 0.0;
        }
        return Math.min(100.0, ((double) requestCount / hardLimit) * 100.0);
    }
}
