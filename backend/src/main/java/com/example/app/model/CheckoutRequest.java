package com.example.app.model;

import com.fasterxml.jackson.annotation.JsonProperty;

public class CheckoutRequest {
    @JsonProperty("item_id")
    private String item_id;

    @JsonProperty("item_price")
    private long item_price;

    @JsonProperty("use_voucher")
    private Boolean use_voucher;

    @JsonProperty("voucher_code")
    private String voucher_code;

    public String getItemId() {
        return item_id;
    }

    public void setItemId(String item_id) {
        this.item_id = item_id;
    }

    public long getItemPrice() {
        return item_price;
    }

    public void setItemPrice(long item_price) {
        this.item_price = item_price;
    }

    public Boolean getUseVoucher() {
        return use_voucher;
    }

    public void setUseVoucher(Boolean use_voucher) {
        this.use_voucher = use_voucher;
    }

    public String getVoucherCode() {
        return voucher_code;
    }

    public void setVoucherCode(String voucher_code) {
        this.voucher_code = voucher_code;
    }
}

