// 사용자 인터랙션 처리
document.addEventListener('DOMContentLoaded', function() {
    // 사이드바 아이템 클릭 이벤트
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 모든 항목에서 active 클래스 제거
            sidebarItems.forEach(i => i.classList.remove('active'));
            
            // 클릭한 항목에 active 추가
            this.classList.add('active');
            
            // 클릭 피드백 효과
            this.style.transform = 'translateX(5px)';
            setTimeout(() => {
                this.style.transform = 'translateX(0)';
            }, 200);
        });
    });
    
    // 그리드 아이템 호버 효과
    const gridItems = document.querySelectorAll('.grid-item');
    gridItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // 스크롤시 헤더 효과
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#000';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // 모바일 메뉴 토글 (필요시 추가)
    const menuToggle = document.querySelector('.header');
    if (window.innerWidth <= 768) {
        menuToggle.addEventListener('click', function() {
            const nav = document.querySelector('.header-nav');
            nav.classList.toggle('show');
        });
    }
});

