// 실시간 도착정보 페이지 JavaScript
document.addEventListener('DOMContentLoaded', function() {

    const stationSearch = document.getElementById('stationSearch');
    const refreshBtn = document.getElementById('refreshBtn');
    const arrivalInfoSection = document.getElementById('arrivalInfoSection');
    const emptyState = document.getElementById('emptyState');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const stationName = document.getElementById('stationName');
    const updateTime = document.getElementById('updateTime');
    const arrivalList = document.getElementById('arrivalList');
    const noArrival = document.getElementById('noArrival');
    const favoritesList = document.getElementById('favoritesList');
    const emptyFavorites = document.getElementById('emptyFavorites');

    let currentStationId = null;
    let autoRefreshInterval = null;

    // 정류장 검색
    if (stationSearch) {
        stationSearch.addEventListener('input', function() {
            const searchValue = this.value.trim();
            if (searchValue.length > 1) {
                // 실제로는 API 호출하여 정류장 검색
                console.log('정류장 검색:', searchValue);
            }
        });

        stationSearch.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const searchValue = this.value.trim();
                if (searchValue) {
                    searchStation(searchValue);
                }
            }
        });
    }

    // 새로고침 버튼
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            if (currentStationId) {
                this.style.animation = 'spin 0.5s ease-in-out';
                setTimeout(() => {
                    this.style.animation = '';
                }, 500);
                loadArrivalInfo(currentStationId);
            }
        });
    }

    // 즐겨찾기 정류장 클릭
    document.addEventListener('click', function(e) {
        const favoriteBtn = e.target.closest('.favorite-station-btn');
        if (favoriteBtn) {
            const stationId = favoriteBtn.getAttribute('data-station-id');
            const name = favoriteBtn.querySelector('.station-name').textContent;
            selectStation(stationId, name);
        }
    });

    // 알람 버튼
    document.addEventListener('click', function(e) {
        const alarmBtn = e.target.closest('.alarm-btn');
        if (alarmBtn) {
            e.stopPropagation();
            alarmBtn.classList.toggle('active');

            if (alarmBtn.classList.contains('active')) {
                console.log('알람 설정');
            } else {
                console.log('알람 해제');
            }
        }
    });

    // 정류장 선택
    function selectStation(stationId, name) {
        currentStationId = stationId;
        stationName.textContent = name;
        stationSearch.value = '';

        // 화면 전환
        emptyState.style.display = 'none';

        // 도착 정보 로드
        loadArrivalInfo(stationId);

        // 자동 새로고침 시작 (30초마다)
        startAutoRefresh();
    }

    // 정류장 검색 실행
    function searchStation(query) {
        showLoading();

        // 실제로는 API 호출
        setTimeout(() => {
            hideLoading();
            // 임시: 첫 번째 검색 결과 선택
            selectStation('123456', query);
        }, 500);
    }

    // 도착 정보 로드
    function loadArrivalInfo(stationId) {
        showLoading();

        // 실제로는 API 호출
        // 임시 데이터
        setTimeout(() => {
            hideLoading();

            const dummyData = [
                {
                    busNumber: '142',
                    busType: 'regular',
                    direction: '유성온천 방면',
                    arrivalTime: '2분',
                    nextBus: '15분',
                    location: '5정류장 전',
                    congestion: '만석',
                    isArriving: true
                },
                {
                    busNumber: '705',
                    busType: 'express',
                    direction: '세종시청 방면',
                    arrivalTime: '8분',
                    nextBus: '25분',
                    location: '10정류장 전',
                    congestion: '여유',
                    isArriving: false
                },
                {
                    busNumber: '102',
                    busType: 'local',
                    direction: '노은동 방면',
                    arrivalTime: '12분',
                    nextBus: '20분',
                    location: '8정류장 전',
                    congestion: '보통',
                    isArriving: false
                }
            ];

            displayArrivalInfo(dummyData);
        }, 500);
    }

    // 도착 정보 표시
    function displayArrivalInfo(data) {
        arrivalInfoSection.style.display = 'block';

        if (data.length === 0) {
            arrivalList.style.display = 'none';
            noArrival.style.display = 'block';
        } else {
            arrivalList.style.display = 'block';
            noArrival.style.display = 'none';

            arrivalList.innerHTML = data.map(bus => `
                <div class="arrival-item">
                    <div class="bus-number-badge ${bus.busType}">${bus.busNumber}</div>
                    <div class="arrival-info">
                        <div class="route-direction">${bus.direction}</div>
                        <div class="arrival-status">
                            <span class="status-primary ${bus.isArriving ? 'arriving' : ''}">${bus.arrivalTime} 후 도착</span>
                            <span class="status-secondary">다음 버스: ${bus.nextBus}</span>
                        </div>
                        <div class="bus-location">${bus.location} · ${bus.congestion}</div>
                    </div>
                    <div class="arrival-actions">
                        <button class="alarm-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            `).join('');
        }

        // 업데이트 시간
        const now = new Date();
        updateTime.textContent = `업데이트: ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
    }

    // 자동 새로고침 시작
    function startAutoRefresh() {
        stopAutoRefresh();
        autoRefreshInterval = setInterval(() => {
            if (currentStationId) {
                loadArrivalInfo(currentStationId);
            }
        }, 30000); // 30초
