package com.example.app.controller;

import com.example.app.model.AuthResponse;
import com.example.app.model.LoginRequest;
import com.example.app.util.JwtUtil;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private static final String COOKIE_NAME = "app-token";

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request, HttpServletResponse response) {
        if (request.getUsername() == null || request.getUsername().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }

        String id = UUID.randomUUID().toString();
        String token = JwtUtil.generateToken(id, request.getUsername());
        Cookie cookie = new Cookie(COOKIE_NAME, token);
        cookie.setHttpOnly(true);
        cookie.setPath("/");
        cookie.setMaxAge(15 * 60);
        cookie.setSecure(false);
        response.addCookie(cookie); 
        return ResponseEntity.ok(new AuthResponse(id, request.getUsername()));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletResponse response) {
        Cookie cookie = new Cookie(COOKIE_NAME, "");
        cookie.setHttpOnly(true);
        cookie.setPath("/");
        cookie.setMaxAge(0);
        cookie.setSecure(false);
        response.addCookie(cookie);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/me")
    public ResponseEntity<AuthResponse> me(HttpServletRequest request) {
        return parseTokenCookie(request)
                .map(claims -> ResponseEntity.ok(new AuthResponse(claims.get("id", String.class), claims.get("username", String.class))))
                .orElse(ResponseEntity.status(HttpStatus.UNAUTHORIZED).build());
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(HttpServletRequest request, HttpServletResponse response) {
        Optional<Claims> claims = parseTokenCookie(request);
        if (!claims.isPresent()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        String id = claims.get().get("id", String.class);
        String username = claims.get().get("username", String.class);
        String token = JwtUtil.generateToken(id, username);
        Cookie cookie = new Cookie(COOKIE_NAME, token);
        cookie.setHttpOnly(true);
        cookie.setPath("/");
        cookie.setMaxAge(15 * 60);
        cookie.setSecure(false);
        response.addCookie(cookie);
        return ResponseEntity.ok(new AuthResponse(id, username));
    }

    private Optional<Claims> parseTokenCookie(HttpServletRequest request) {
        if (request.getCookies() == null) {
            return Optional.empty();
        }
        for (Cookie cookie : request.getCookies()) {
            if (COOKIE_NAME.equals(cookie.getName())) {
                try {
                    return Optional.of(JwtUtil.parseToken(cookie.getValue()));
                } catch (Exception ignored) {
                }
            }
        }
        return Optional.empty();
    }
}

