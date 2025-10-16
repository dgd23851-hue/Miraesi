package com.example.firstproject.Repository;

import com.example.firstproject.domain.SeoulBusStop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface StopRepository extends JpaRepository<SeoulBusStop, String> {

    // 기본 목록: 이름+ARS 단위로 대표 1건
    @Query(value = """
            SELECT stop_name AS stopName, ars_id AS arsId, MIN(stop_id) AS stopId, AVG(lat) AS lat, AVG(lon) AS lon
            FROM seoul_bus_stops
            GROUP BY stop_name, ars_id
            ORDER BY stop_name ASC
            LIMIT 100
            """, nativeQuery = true)
    List<StopListItem> findTop100GroupedDefault();

    // ARS 검색: 같은 ARS는 1건
    @Query(value = """
            SELECT stop_name AS stopName, ars_id AS arsId, MIN(stop_id) AS stopId, AVG(lat) AS lat, AVG(lon) AS lon
            FROM seoul_bus_stops
            WHERE ars_id LIKE CONCAT(:arsPrefix, '%')
            GROUP BY stop_name, ars_id
            ORDER BY stop_name ASC
            LIMIT 100
            """, nativeQuery = true)
    List<StopListItem> findTop100GroupedByArsPrefix(String arsPrefix);

    // ✅ 부분검색: 정규화(name_norm)로 묶어서 1줄씩
    @Query(value = """
            SELECT MIN(stop_name) AS stopName, MIN(ars_id) AS arsId, MIN(stop_id) AS stopId, AVG(lat) AS lat, AVG(lon) AS lon
            FROM seoul_bus_stops
            WHERE name_norm LIKE CONCAT('%', :qnorm, '%')
            GROUP BY name_norm
            ORDER BY stopName ASC
            LIMIT 100
            """, nativeQuery = true)
    List<StopListItem> findTop100GroupedByNameNorm(String qnorm);

    // ✅ 완전검색: 이름 정확 일치 시, 딱 1줄만 (이름 기준 대표 1건)
    boolean existsByStopName(String stopName);

    @Query(value = """
            SELECT MIN(stop_name) AS stopName, MIN(ars_id) AS arsId, MIN(stop_id) AS stopId, AVG(lat) AS lat, AVG(lon) AS lon
            FROM seoul_bus_stops
            WHERE stop_name = :qExact
            GROUP BY stop_name
            LIMIT 1
            """, nativeQuery = true)
    List<StopListItem> findExactOneByStopName(String qExact);
}
