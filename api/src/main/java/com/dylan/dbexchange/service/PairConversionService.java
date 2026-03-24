package com.dylan.dbexchange.service;

import com.dylan.dbexchange.client.ExchangeRateClient;
import com.dylan.dbexchange.model.PairConverstionResponse;
import org.springframework.stereotype.Service;

@Service
public class PairConversionService {

    private final ExchangeRateClient exchangeRateClient;

    public PairConversionService(ExchangeRateClient exchangeRateClient) {
        this.exchangeRateClient = exchangeRateClient;
    }

    public double pairConversion(String baseCurrency, String targetCurrency) {

        PairConverstionResponse response = exchangeRateClient.getPairRate(baseCurrency, targetCurrency);
        return response.getConversion_rate();
    }

}
