// 메인 페이지 JavaScript
document.addEventListener('DOMContentLoaded', function() {

    // 검색 기능
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.querySelector('.search-button');

    if (searchButton) {
        searchButton.addEventListener('click', function() {
            const searchValue = searchInput.value.trim();

            if (searchValue) {
                console.log('검색어:', searchValue);
                // 여기에 검색 로직 추가
                alert('검색어: ' + searchValue);
            } else {
                alert('검색어를 입력해주세요.');
            }
        });
    }

    // Enter 키로 검색
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchButton.click();
            }
        });
    }

    // 메뉴 카드 클릭 이벤트
    const menuCards = document.querySelectorAll('.menu-card');
    menuCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');

            // 경로에 따라 페이지 이동
            if (href === '#route') {
                window.location.href = '/route-search';
            } else if (href === '#arrival') {
                window.location.href = '/arrival';
            } else if (href === '#favorites') {
                window.location.href = '/favorites';
            } else if (href === '#map') {
                window.location.href = '/map';
            } else {
                console.log('메뉴 클릭:', href);
            }
        });
    });

    // 공지사항 클릭 이벤트
    const noticeItems = document.querySelectorAll('.notice-item');
    noticeItems.forEach(item => {
        item.addEventListener('click', function() {
            const title = this.querySelector('.notice-title').textContent;
            console.log('공지사항 클릭:', title);
            // 여기에 공지사항 상세 보기 로직 추가
            alert('공지사항: ' + title);
        });
    });

    // 검색창 포커스 효과
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.parentElement.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15)';
        });

        searchInput.addEventListener('blur', function() {
            this.parentElement.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        });
    }
});