// 경로 검색 페이지 JavaScript
document.addEventListener('DOMContentLoaded', function() {

    const startInput = document.getElementById('startLocation');
    const endInput = document.getElementById('endLocation');
    const swapBtn = document.getElementById('swapBtn');
    const searchRouteBtn = document.getElementById('searchRouteBtn');
    const emptyState = document.getElementById('emptyState');
    const searchResults = document.getElementById('searchResults');
    const optionBtns = document.querySelectorAll('.option-btn');
    const currentLocationBtn = document.querySelector('.current-location-btn');

    // 출발지/도착지 교환
    if (swapBtn) {
        swapBtn.addEventListener('click', function() {
            const temp = startInput.value;
            startInput.value = endInput.value;
            endInput.value = temp;
        });
    }

    // 현재 위치 버튼
    if (currentLocationBtn) {
        currentLocationBtn.addEventListener('click', function() {
            // 실제로는 Geolocation API 사용
            startInput.value = '현재 위치';
            console.log('현재 위치 가져오기');
        });
    }

    // 경로 검색 버튼
    if (searchRouteBtn) {
        searchRouteBtn.addEventListener('click', function() {
            const start = startInput.value.trim();
            const end = endInput.value.trim();

            if (!start || !end) {
                alert('출발지와 도착지를 모두 입력해주세요.');
                return;
            }

            console.log('경로 검색:', start, '→', end);

            // 결과 표시
            emptyState.style.display = 'none';
            searchResults.style.display = 'block';

            // 실제로는 API 호출하여 결과 받아오기
        });
    }

    // 검색 옵션 선택
    optionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            optionBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const option = this.getAttribute('data-option');
            console.log('선택된 옵션:', option);

            // 검색 결과가 있으면 다시 검색
            if (searchResults.style.display === 'block') {
                console.log('옵션에 따라 결과 재정렬');
            }
        });
    });

    // 상세보기 버튼
    const detailBtns = document.querySelectorAll('.detail-btn');
    detailBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('경로 상세보기');
            // 상세 정보 모달 또는 페이지 이동
            alert('경로 상세 정보를 표시합니다.');
        });
    });

    // Enter 키로 검색
    [startInput, endInput].forEach(input => {
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    searchRouteBtn.click();
                }
            });
        }
    });
});