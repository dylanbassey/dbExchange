package com.dylan.dbexchange.controller;

import com.dylan.dbexchange.exception.IllegalArgumentException;
import com.dylan.dbexchange.service.CurrencyService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class CurrencyController {

    private final CurrencyService currencyService;

    public CurrencyController( CurrencyService currencyService) {
        this.currencyService = currencyService;
    }

    @GetMapping("/convert")
    public double convert(
            @RequestParam String to,
            @RequestParam String from,
            @RequestParam double amount) {

        if(amount < 1) {
            throw new IllegalArgumentException("Amount must be greater than or equal to 1");
        }

        return currencyService.convert(from, to, amount);
    }
}
