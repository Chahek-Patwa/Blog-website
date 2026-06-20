package com.blog.blogapi.Controller;

import com.blog.blogapi.Service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register() {
        String message = authService.register();

        return ResponseEntity.ok(Map.of(
                "message", message
        ));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login() {
        String message = authService.login();

        return ResponseEntity.ok(Map.of(
                "message", message
        ));
    }
}