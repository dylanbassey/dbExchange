package com.dylan.dbexchange.service;

import com.dylan.dbexchange.client.ExchangeRateClient;
import com.dylan.dbexchange.exception.CurrencyNotFoundException;
import com.dylan.dbexchange.model.ExchangeRateResponse;
import org.springframework.stereotype.Service;

@Service
public class CurrencyService {

    private final ExchangeRateClient exchangeRateClient;

    public CurrencyService(ExchangeRateClient exchangeRateClient) {
        this.exchangeRateClient = exchangeRateClient;
    }

    public double convert(String from, String to, double amount) {
        ExchangeRateResponse response = exchangeRateClient.getRates(from);
        Double rate = response.getConversion_rates().get(to);

        if(rate == null) {
            throw new CurrencyNotFoundException(to);
        }

        return amount * rate;
    }
}
