package com.dylan.dbexchange.client;

import com.dylan.dbexchange.model.ExchangeRateResponse;
import com.dylan.dbexchange.model.PairConverstionResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class ExchangeRateClient {

    private final RestTemplate restTemplate;

    @Value("${exchange.api.key}")
    private String apiKey;

    @Value("${exchange.api.url}")
    private String apiUrl;

    public ExchangeRateClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public ExchangeRateResponse getRates(String baseCurrency) {
        String url = apiUrl + "/" + apiKey + "/latest/" + baseCurrency;
        return restTemplate.getForObject(url, ExchangeRateResponse.class);
    }

    public PairConverstionResponse getPairRate(String baseCurrency, String targetCurrency) {
        String url = apiUrl + "/" + apiKey + "/pair/" + baseCurrency + "/" + targetCurrency;
        return restTemplate.getForObject(url, PairConverstionResponse.class);
    }

}
