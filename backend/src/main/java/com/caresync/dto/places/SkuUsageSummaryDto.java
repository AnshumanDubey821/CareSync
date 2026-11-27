package com.caresync.dto.places;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Granular usage and budget tracking summary for an individual Google Places / Maps billing SKU.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SkuUsageSummaryDto {

    private String skuName;
    private long count;
    private long warningThreshold;
    private long hardLimit;
    private long remainingQuota;
    private String status; // "NORMAL", "WARNING", "HARD_LIMIT_REACHED"
}
