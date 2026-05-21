package com.example.app.model;

public class CheckoutResponse {
    private long original_price;
    private long discount_amount;
    private long final_price;
    private long points_earned;
    private boolean voucher_applied;

    public CheckoutResponse(long original_price, long discount_amount, long final_price, long points_earned, boolean voucher_applied) {
        this.original_price = original_price;
        this.discount_amount = discount_amount;
        this.final_price = final_price;
        this.points_earned = points_earned;
        this.voucher_applied = voucher_applied;
    }

    public long getOriginal_price() {
        return original_price;
    }

    public long getDiscount_amount() {
        return discount_amount;
    }

    public long getFinal_price() {
        return final_price;
    }

    public long getPoints_earned() {
        return points_earned;
    }

    public boolean isVoucher_applied() {
        return voucher_applied;
    }
}
