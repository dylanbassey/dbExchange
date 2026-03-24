package com.dylan.dbexchange.model;

import lombok.Data;

@Data
public class PairConverstionResponse {

    private String result;
    private String documentation;
    private String terms_of_use;
    private Integer time_last_update_unix;
    private String time_last_update_utc;
    private Integer time_next_update_unix;
    private String time_next_update_utc;
    private String base_code;
    private String target_code;
    private double conversion_rate;

}
