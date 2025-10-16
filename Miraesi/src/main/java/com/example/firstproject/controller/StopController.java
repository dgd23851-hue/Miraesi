package com.example.firstproject.controller;

import com.example.firstproject.Repository.StopRepository;
import com.example.firstproject.Repository.StopListItem;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;

@Controller
public class StopController {

    private final StopRepository stopRepo;

    public StopController(StopRepository stopRepo) {
        this.stopRepo = stopRepo;
    }

    @GetMapping({"/map", "/map/", "/stops/map", "/stops/map/"})
    public String routeMap() {
        return "stops/route-map";  // ✅ 폴더명 포함해서 반환
    }

    @GetMapping({"/stops", "/stops/"})
    public String listStops(@RequestParam(required = false) String q, Model model) {
        String keyword = (q == null) ? "" : q.trim();
        List<StopListItem> items;

        if (keyword.isEmpty()) {
            items = stopRepo.findTop100GroupedDefault();
        } else if (keyword.matches("\\d+")) {
            // 숫자면 ARS 검색
            items = stopRepo.findTop100GroupedByArsPrefix(keyword);
        } else if (stopRepo.existsByStopName(keyword)) {
            // ✅ 완전검색: 정확히 같은 이름이면 1줄만
            items = stopRepo.findExactOneByStopName(keyword);
        } else {
            // ✅ 부분검색: 정규화 검색으로 묶어서 1줄씩
            String qnorm = normalize(keyword);
            items = stopRepo.findTop100GroupedByNameNorm(qnorm);
        }

        model.addAttribute("q", keyword);
        model.addAttribute("count", items.size());
        model.addAttribute("stops", items);
        return "stops/list";
    }

    /**
     * 괄호 내용 제거 → 공백/특수문자 제거 → 소문자
     */
    private static String normalize(String s) {
        if (s == null) return "";
        s = s.replaceAll("\\([^)]*\\)", "");
        s = s.replaceAll("[\\s·._-]", "");
        return s.toLowerCase();
    }
    // 실시간 도착정보: /arrival → templates/stops/arrival.mustache
    @GetMapping({"/arrival", "/arrival/", "/stops/arrival", "/stops/arrival/"})
    public String arrivalPage() {
        return "stops/arrival";   // ✅ 폴더명 포함
    }
}
