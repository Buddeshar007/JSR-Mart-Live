package com.jsrmart.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> creds) {
        String email = creds.getOrDefault("email", "");
        String password = creds.getOrDefault("password", "");
        Map<String, Object> res = new HashMap<>();

        if (email.contains("@") && password.length() >= 4) {
            String name = email.split("@")[0];
            res.put("success", true);
            res.put("name", name.substring(0, 1).toUpperCase() + name.substring(1));
            res.put("email", email);
            res.put("token", UUID.randomUUID().toString());
        } else {
            res.put("success", false);
            res.put("message", "Sahi email aur kam se kam 4 akshar ka password dalein");
        }
        return res;
    }
}
