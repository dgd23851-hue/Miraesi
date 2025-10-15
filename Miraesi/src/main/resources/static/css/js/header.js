// 모바일 메뉴 토글 기능
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navigation = document.querySelector('.navigation');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navigation.classList.toggle('mobile-active');
        });
    }

    // 네비게이션 링크 클릭 시 모바일 메뉴 닫기
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navigation.classList.remove('mobile-active');
        });
    });
});