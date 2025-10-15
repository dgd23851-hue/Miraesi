package com.example.firstproject.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class mainController {
    @GetMapping("/main")
    public String seeyouagain(Model model) {

        model.addAttribute("user", "맹꽁이");
        return "main";
    }

    @Controller
    public class RouteController {

        @GetMapping("/route-search")
        public String routeSearch() {
            return "route-search"; // route-search.mustache를 렌더링
        }
    }
}
