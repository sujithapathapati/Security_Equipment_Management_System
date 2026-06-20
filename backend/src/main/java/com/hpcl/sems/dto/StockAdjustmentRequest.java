package com.hpcl.sems.dto;

import jakarta.validation.constraints.NotNull;

public record StockAdjustmentRequest(@NotNull Integer quantityDelta) {
}
