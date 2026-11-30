package com.jsrmart.controller;

import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final List<Map<String, Object>> orders = new CopyOnWriteArrayList<>();

    @PostMapping
    public Map<String, Object> placeOrder(@RequestBody Map<String, Object> orderData) {
        Map<String, Object> order = new HashMap<>(orderData);
        order.put("orderId", "JSR-" + (1000 + orders.size() + 1));
        order.put("status", "Confirmed & Packing");
        order.put("date", LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a")));
        orders.add(0, order);
        return order;
    }

    @GetMapping
    public List<Map<String, Object>> getOrders(@RequestParam(required = false) String email) {
        if (email == null || email.isEmpty()) {
            return orders;
        }
        return orders.stream()
                .filter(o -> email.equalsIgnoreCase(String.valueOf(o.get("userEmail"))))
                .collect(Collectors.toList());
    }
}
