// 페이지 로드시 애니메이션 효과
document.addEventListener('DOMContentLoaded', function() {
    // 그리드 아이템 순차 페이드인 애니메이션
    const gridItems = document.querySelectorAll('.grid-item');
    
    gridItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 50);
    });
    
    // 헤더 고정 효과
    const header = document.querySelector('.header');
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
});

