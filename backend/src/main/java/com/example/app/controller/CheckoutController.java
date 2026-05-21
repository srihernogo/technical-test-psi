package com.example.app.controller;

import com.example.app.model.CheckoutRequest;
import com.example.app.model.CheckoutResponse;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CheckoutController {
    @PostMapping("/checkout")
    public CheckoutResponse checkout(@RequestBody CheckoutRequest request) {
        long originalPrice = request.getItemPrice();
        boolean voucherApplied = Boolean.TRUE.equals(request.getUseVoucher());
        long discountAmount = voucherApplied ? Math.round(originalPrice * 0.5) : 0;
        long finalPrice = originalPrice - discountAmount;
        long pointsEarned = voucherApplied ? Math.round(discountAmount * 0.02) : 0;
        return new CheckoutResponse(originalPrice, discountAmount, finalPrice, pointsEarned, voucherApplied);
    }
}
