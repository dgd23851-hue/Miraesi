// 푸터 JavaScript
document.addEventListener('DOMContentLoaded', function() {

    // 소셜 링크 클릭 이벤트
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.getAttribute('aria-label');
            console.log('소셜 링크 클릭:', platform);
            // 여기에 실제 소셜 미디어 링크 로직 추가
        });
    });

    // 푸터 링크 클릭 이벤트
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            console.log('푸터 링크 클릭:', href);
            // 여기에 페이지 이동 로직 추가
        });
    });

    // 하단 링크 클릭 이벤트
    const bottomLinks = document.querySelectorAll('.footer-bottom-links a');
    bottomLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            console.log('하단 링크 클릭:', href);
            // 여기에 페이지 이동 로직 추가
        });
    });

    // 현재 연도 자동 업데이트 (옵션)
    const copyrightText = document.querySelector('.copyright');
    if (copyrightText) {
        const currentYear = new Date().getFullYear();
        copyrightText.textContent = `© ${currentYear} 버스 도착 안내. All rights reserved.`;
    }
});