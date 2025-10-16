package com.example.firstproject.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DebugController {
    @GetMapping({"/__debug/ping", "/__debug/ping/"})
    public String ping() {
        return "pong";
    }
}