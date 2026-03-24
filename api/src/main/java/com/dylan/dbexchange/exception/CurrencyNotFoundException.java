package com.dylan.dbexchange.exception;

public class CurrencyNotFoundException extends RuntimeException {

    public CurrencyNotFoundException(String currency) {
        super("Currency not found: " + currency);
    }
}
