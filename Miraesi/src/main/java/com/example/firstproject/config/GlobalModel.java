// src/main/java/com/example/firstproject/config/GlobalModel.java
package com.example.firstproject.config;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ModelAttribute;

@ControllerAdvice
public class GlobalModel {
    @ModelAttribute("_ctx")
    public String ctx(HttpServletRequest req) {
        return req.getContextPath(); // "" 또는 "/앱경로"
    }
}
