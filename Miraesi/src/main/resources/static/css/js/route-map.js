// 노선도 페이지 JavaScript
document.addEventListener('DOMContentLoaded', function() {

    const routeSearch = document.getElementById('routeSearch');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const routesGrid = document.getElementById('routesGrid');
    const noResults = document.getElementById('noResults');
    const routeModal = document.getElementById('routeModal');

    // 검색 기능
    if (routeSearch) {
        routeSearch.addEventListener('input', function() {
            const searchValue = this.value.trim().toLowerCase();
            filterRoutes(searchValue, getCurrentFilter());
        });
    }

    // 필터 탭
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // 탭 활성화
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // 필터링
            const searchValue = routeSearch.value.trim().toLowerCase();
            filterRoutes(searchValue, filter);
        });
    });

    // 현재 활성화된 필터 가져오기
    function getCurrentFilter() {
        const activeTab = document.querySelector('.filter-tab.active');
        return activeTab ? activeTab.getAttribute('data-filter') : 'all';
    }

    // 노선 필터링
    function filterRoutes(searchValue, filter) {
        const routeCards = document.querySelectorAll('.route-card');
        let visibleCount = 0;

        routeCards.forEach(card => {
            const routeType = card.getAttribute('data-type');
            const routeNumber = card.querySelector('.route-number').textContent.toLowerCase();
            const routeName = card.querySelector('.route-name').textContent.toLowerCase();

            // 검색어 매칭
            const matchesSearch = !searchValue ||
                                 routeNumber.includes(searchValue) ||
                                 routeName.includes(searchValue);

            // 필터 매칭
            const matchesFilter = filter === 'all' || routeType === filter;

            if (matchesSearch && matchesFilter) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // 결과 없음 표시
        if (visibleCount === 0) {
            noResults.style.display = 'block';
            routesGrid.style.display = 'none';
        } else {
            noResults.style.display = 'none';
            routesGrid.style.display = 'grid';
        }
    }

    // 즐겨찾기 버튼
    document.addEventListener('click', function(e) {
        if (e.target.closest('.favorite-btn')) {
            e.stopPropagation();
            const btn = e.target.closest('.favorite-btn');
            btn.classList.toggle('active');

            if (btn.classList.contains('active')) {
                console.log('즐겨찾기 추가');
            } else {
                console.log('즐겨찾기 제거');
            }
        }
    });

    // 노선 카드 클릭 - 모달 열기
    document.addEventListener('click', function(e) {
        const routeCard = e.target.closest('.route-card');
        if (routeCard && !e.target.closest('.favorite-btn')) {
            const routeNumber = routeCard.querySelector('.route-number').textContent;
            const routeName = routeCard.querySelector('.route-name').textContent;
            const routeType = routeCard.getAttribute('data-type');

            openModal(routeNumber, routeName, routeType);
        }
    });

    // 모달 열기
    window.openModal = function(routeNumber, routeName, routeType) {
        const modal = document.getElementById('routeModal');
        const modalRouteNumber = document.getElementById('modalRouteNumber');
        const modalRouteType = document.getElementById('modalRouteType');
        const modalRouteName = document.getElementById('modalRouteName');

        modalRouteNumber.textContent = routeNumber;
        modalRouteType.textContent = getTypeLabel(routeType);
        modalRouteName.textContent = routeName;

        // 실제로는 API를 통해 정류장 목록을 가져와야 함
        loadStopsList(routeNumber);

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    // 모달 닫기
    window.closeModal = function() {
        const modal = document.getElementById('routeModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    // 타입 라벨 가져오기
    function getTypeLabel(type) {
        const labels = {
            'regular': '일반',
            'express': '급행',
            'local': '지선',
            'wide': '광역'
        };
        return labels[type] || '일반';
    }

    // 정류장 목록 로드
    function loadStopsList(routeNumber) {
        const stopsList = document.getElementById('modalStopsList');

        // 실제로는 API 호출
        // 임시 데이터 (실제로는 서버에서 가져와야 함)
        const dummyStops = [
            '대전역',
            '중앙로역',
            '대전시청',
            '갤러리아백화점',
            '유성온천'
        ];

        stopsList.innerHTML = dummyStops.map((stop, index) => `
            <div class="stop-item">
                <div class="stop-marker">${index + 1}</div>
                <div class="stop-name">${stop}</div>
            </div>
        `).join('');
    }

    // ESC 키로 모달 닫기
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
});