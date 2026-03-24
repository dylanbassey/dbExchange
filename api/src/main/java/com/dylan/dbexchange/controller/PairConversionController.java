package com.dylan.dbexchange.controller;

import com.dylan.dbexchange.service.PairConversionService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class PairConversionController {

    private final PairConversionService pairConversionService;

    public PairConversionController(PairConversionService pairConversionService) {
        this.pairConversionService = pairConversionService;
    }

    @GetMapping("/pair")
    public double getPairConversion(
            @RequestParam String base_currency,
            @RequestParam String target_currency
    ) {
        return pairConversionService.pairConversion(base_currency, target_currency);
    }
}
