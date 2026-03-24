package com.dylan.dbexchange.model;

import lombok.Data;
import java.util.Map;

@Data
public class ExchangeRateResponse {
    private String result;
    private String documentation;
    private String terms;
    private Integer time_last_update_unix;
    private String time_last_update_utc;
    private Integer time_next_update_unix;
    private String time_next_update_utc;
    private String base_code;
    private Map<String, Double> conversion_rates;
}
