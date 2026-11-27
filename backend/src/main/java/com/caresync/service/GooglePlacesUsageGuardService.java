package com.caresync.service;

import com.caresync.config.GooglePlacesProperties;
import com.caresync.dto.places.GooglePlacesUsageDto;
import com.caresync.dto.places.SkuUsageSummaryDto;
import com.caresync.entity.GooglePlacesUsage;
import com.caresync.exception.GooglePlacesMonthlyLimitExceededException;
import com.caresync.repository.GooglePlacesUsageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Durable, persistent, concurrency-safe monthly usage guard for Google Places API calls.
 * Protects against runaway costs and unauthorized automated traffic by persisting request
 * counts into the relational database across application restarts.
 *
 * NOTE: This counter is an application-level safeguard and does not represent official Google Cloud
 * billing counters, nor can it track usage by other apps using the same GCP project or API key.
 * Independent Google Cloud budget alerts and quotas must be maintained in Google Cloud Console.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class GooglePlacesUsageGuardService {

    private final GooglePlacesUsageRepository usageRepository;
    private final GooglePlacesProperties properties;

    public static final String POLICY_DISCLAIMER =
            "This usage counter is an application-level safeguard enforcing CareSync cost protection budgets for Google Places API. " +
            "Note: Backend tracking counts API proxy requests (Text Search Pro, Details Essentials, Photos, Nearby Search). " +
            "Client-side Dynamic Maps tile requests are initiated in the browser by the Google Maps JavaScript API and cannot be directly counted by the backend; " +
            "ensure Google Cloud Console budget alerts and domain HTTP referrer restrictions are configured.";

    /**
     * Atomically validates that the current month's hard limit has not been reached,
     * emits an alert if the warning threshold is reached, and increments the durable counter.
     *
     * @param operation description of the billable operation being guarded (e.g. "search", "details", "photo", "nearby")
     * @throws GooglePlacesMonthlyLimitExceededException if hard cutoff has been reached
     */
    @Transactional
    public synchronized GooglePlacesUsage checkAndIncrementUsage(String operation) {
        String currentYearMonth = YearMonth.now().toString();
        GooglePlacesProperties.MonthlyGuard monthlyGuard = properties.getMonthlyGuard();
        long configuredWarning = monthlyGuard.getWarningLimit();
        long configuredHard = monthlyGuard.getHardLimit();

        GooglePlacesUsage usage = usageRepository.findByYearMonthForUpdate(currentYearMonth)
                .orElseGet(() -> {
                    LocalDateTime now = LocalDateTime.now();
                    GooglePlacesUsage newRecord = GooglePlacesUsage.builder()
                            .yearMonth(currentYearMonth)
                            .requestCount(0L)
                            .textSearchCount(0L)
                            .detailsCount(0L)
                            .photoCount(0L)
                            .nearbySearchCount(0L)
                            .warningThreshold(configuredWarning)
                            .hardLimit(configuredHard)
                            .createdAt(now)
                            .updatedAt(now)
                            .build();
                    return usageRepository.saveAndFlush(newRecord);
                });

        usage.setWarningThreshold(configuredWarning);
        usage.setHardLimit(configuredHard);

        // 1. Check aggregate hard limit
        if (usage.getRequestCount() >= configuredHard) {
            log.error("Google Places API aggregate hard limit exceeded for month {}: count={}/limit={}. Operation [{}] blocked.",
                    currentYearMonth, usage.getRequestCount(), configuredHard, operation);
            throw new GooglePlacesMonthlyLimitExceededException(
                    "Monthly Google Places API request limit has been reached (" + configuredHard +
                    " requests). Further requests are temporarily suspended to prevent unexpected charges. " +
                    "Please contact the system administrator.");
        }

        // 2. Check granular SKU-specific hard limits
        String op = operation != null ? operation.toLowerCase().trim() : "general";
        if (op.contains("text") || op.contains("search")) {
            GooglePlacesProperties.SkuLimit sku = monthlyGuard.getTextSearchPro();
            if (sku != null) {
                if (usage.getTextSearchCount() >= sku.getHardLimit()) {
                    log.error("Google Places Text Search Pro monthly hard limit reached: {}/{}", usage.getTextSearchCount(), sku.getHardLimit());
                    throw new GooglePlacesMonthlyLimitExceededException(
                            "Monthly Google Places Text Search Pro quota exceeded (" + sku.getHardLimit() + " requests).");
                }
                long nextSkuCount = usage.getTextSearchCount() + 1;
                if (nextSkuCount >= sku.getWarningLimit()) {
                    log.warn("ALERT: Google Places Text Search Pro warning threshold reached: count={}/warning={}/hardLimit={}",
                            nextSkuCount, sku.getWarningLimit(), sku.getHardLimit());
                }
                usage.setTextSearchCount(nextSkuCount);
            }
        } else if (op.contains("detail")) {
            GooglePlacesProperties.SkuLimit sku = monthlyGuard.getDetailsEssentials();
            if (sku != null) {
                if (usage.getDetailsCount() >= sku.getHardLimit()) {
                    log.error("Google Places Details Essentials monthly hard limit reached: {}/{}", usage.getDetailsCount(), sku.getHardLimit());
                    throw new GooglePlacesMonthlyLimitExceededException(
                            "Monthly Google Places Details Essentials quota exceeded (" + sku.getHardLimit() + " requests).");
                }
                long nextSkuCount = usage.getDetailsCount() + 1;
                if (nextSkuCount >= sku.getWarningLimit()) {
                    log.warn("ALERT: Google Places Details Essentials warning threshold reached: count={}/warning={}/hardLimit={}",
                            nextSkuCount, sku.getWarningLimit(), sku.getHardLimit());
                }
                usage.setDetailsCount(nextSkuCount);
            }
        } else if (op.contains("photo")) {
            GooglePlacesProperties.SkuLimit sku = monthlyGuard.getPhoto();
            if (sku != null) {
                if (usage.getPhotoCount() >= sku.getHardLimit()) {
                    log.error("Google Places Photo monthly hard limit reached: {}/{}", usage.getPhotoCount(), sku.getHardLimit());
                    throw new GooglePlacesMonthlyLimitExceededException(
                            "Monthly Google Places Photo quota exceeded (" + sku.getHardLimit() + " requests).");
                }
                long nextSkuCount = usage.getPhotoCount() + 1;
                if (nextSkuCount >= sku.getWarningLimit()) {
                    log.warn("ALERT: Google Places Photo warning threshold reached: count={}/warning={}/hardLimit={}",
                            nextSkuCount, sku.getWarningLimit(), sku.getHardLimit());
                }
                usage.setPhotoCount(nextSkuCount);
            }
        } else if (op.contains("nearby")) {
            GooglePlacesProperties.SkuLimit sku = monthlyGuard.getNearbySearchPro();
            if (sku != null) {
                if (usage.getNearbySearchCount() >= sku.getHardLimit()) {
                    log.error("Google Places Nearby Search Pro monthly hard limit reached: {}/{}", usage.getNearbySearchCount(), sku.getHardLimit());
                    throw new GooglePlacesMonthlyLimitExceededException(
                            "Monthly Google Places Nearby Search Pro quota exceeded (" + sku.getHardLimit() + " requests).");
                }
                long nextSkuCount = usage.getNearbySearchCount() + 1;
                if (nextSkuCount >= sku.getWarningLimit()) {
                    log.warn("ALERT: Google Places Nearby Search Pro warning threshold reached: count={}/warning={}/hardLimit={}",
                            nextSkuCount, sku.getWarningLimit(), sku.getHardLimit());
                }
                usage.setNearbySearchCount(nextSkuCount);
            }
        }

        // 3. Increment aggregate count
        long nextCount = usage.getRequestCount() + 1;
        if (nextCount >= usage.getWarningThreshold()) {
            log.warn("ALERT: Google Places API aggregate monthly usage warning threshold reached for {}: count={}/warning={}/hardLimit={}",
                    currentYearMonth, nextCount, usage.getWarningThreshold(), usage.getHardLimit());
        }

        usage.setRequestCount(nextCount);
        usage.setUpdatedAt(LocalDateTime.now());
        return usageRepository.saveAndFlush(usage);
    }

    /**
     * Retrieves current month's usage overview for administration and monitoring.
     */
    @Transactional(readOnly = true)
    public GooglePlacesUsageDto getUsageSummary() {
        String currentYearMonth = YearMonth.now().toString();
        GooglePlacesProperties.MonthlyGuard monthlyGuard = properties.getMonthlyGuard();

        GooglePlacesUsage usage = usageRepository.findById(currentYearMonth)
                .orElseGet(() -> GooglePlacesUsage.builder()
                        .yearMonth(currentYearMonth)
                        .requestCount(0L)
                        .textSearchCount(0L)
                        .detailsCount(0L)
                        .photoCount(0L)
                        .nearbySearchCount(0L)
                        .warningThreshold(monthlyGuard.getWarningLimit())
                        .hardLimit(monthlyGuard.getHardLimit())
                        .createdAt(LocalDateTime.now())
                        .updatedAt(LocalDateTime.now())
                        .build()
                );

        String status = "NORMAL";
        if (usage.getRequestCount() >= usage.getHardLimit()) {
            status = "HARD_LIMIT_REACHED";
        } else if (usage.getRequestCount() >= usage.getWarningThreshold()) {
            status = "WARNING";
        }

        long remainingQuota = Math.max(0, usage.getHardLimit() - usage.getRequestCount());

        Map<String, SkuUsageSummaryDto> skuMap = new LinkedHashMap<>();
        skuMap.put("text_search_pro", buildSkuDto("Places Text Search Pro", usage.getTextSearchCount(), monthlyGuard.getTextSearchPro()));
        skuMap.put("details_essentials", buildSkuDto("Places Details Essentials", usage.getDetailsCount(), monthlyGuard.getDetailsEssentials()));
        skuMap.put("places_photo", buildSkuDto("Places Photo", usage.getPhotoCount(), monthlyGuard.getPhoto()));
        skuMap.put("nearby_search_pro", buildSkuDto("Places Nearby Search Pro", usage.getNearbySearchCount(), monthlyGuard.getNearbySearchPro()));
        skuMap.put("dynamic_maps", buildSkuDto("Dynamic Maps (Client-side JS)", 0L, monthlyGuard.getDynamicMaps()));

        return GooglePlacesUsageDto.builder()
                .yearMonth(usage.getYearMonth())
                .requestCount(usage.getRequestCount())
                .textSearchCount(usage.getTextSearchCount())
                .detailsCount(usage.getDetailsCount())
                .photoCount(usage.getPhotoCount())
                .nearbySearchCount(usage.getNearbySearchCount())
                .warningThreshold(usage.getWarningThreshold())
                .hardLimit(usage.getHardLimit())
                .remainingQuota(remainingQuota)
                .status(status)
                .skuBreakdown(skuMap)
                .createdAt(usage.getCreatedAt())
                .updatedAt(usage.getUpdatedAt())
                .policyDisclaimer(POLICY_DISCLAIMER)
                .build();
    }

    private SkuUsageSummaryDto buildSkuDto(String skuName, long count, GooglePlacesProperties.SkuLimit limit) {
        if (limit == null) {
            return SkuUsageSummaryDto.builder()
                    .skuName(skuName)
                    .count(count)
                    .warningThreshold(0)
                    .hardLimit(0)
                    .remainingQuota(0)
                    .status("NORMAL")
                    .build();
        }

        String skuStatus = "NORMAL";
        if (limit.getHardLimit() > 0 && count >= limit.getHardLimit()) {
            skuStatus = "HARD_LIMIT_REACHED";
        } else if (limit.getWarningLimit() > 0 && count >= limit.getWarningLimit()) {
            skuStatus = "WARNING";
        }

        long remaining = limit.getHardLimit() > 0 ? Math.max(0, limit.getHardLimit() - count) : 0;

        return SkuUsageSummaryDto.builder()
                .skuName(skuName)
                .count(count)
                .warningThreshold(limit.getWarningLimit())
                .hardLimit(limit.getHardLimit())
                .remainingQuota(remaining)
                .status(skuStatus)
                .build();
    }

    /**
     * Administrative reset of monthly usage for current month.
     */
    @Transactional
    public void resetMonthlyUsage(String yearMonth, String adminUsername) {
        log.warn("ADMIN AUDIT: Administrator [{}] manually reset Google Places monthly usage for [{}]",
                adminUsername, yearMonth);
        GooglePlacesUsage usage = usageRepository.findById(yearMonth)
                .orElseThrow(() -> new IllegalArgumentException("No usage record found for month: " + yearMonth));
        usage.setRequestCount(0L);
        usage.setTextSearchCount(0L);
        usage.setDetailsCount(0L);
        usage.setPhotoCount(0L);
        usage.setNearbySearchCount(0L);
        usage.setUpdatedAt(LocalDateTime.now());
        usageRepository.save(usage);
    }
}
