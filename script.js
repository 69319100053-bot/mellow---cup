document.addEventListener('DOMContentLoaded', () => {
    // 1. จัดการเมนูมือถือ (Hamburger Menu Toggle)
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // ปิดเมนูอัตโนมัติเมื่อคลิกลิงก์บนมือถือ
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. เพิ่มเงาให้ Navbar เมื่อเลื่อนหน้าจอลง (Sticky Navbar Effect)
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. ระบบเปิด Modal เมื่อคลิกปุ่ม "สั่งเมนูนี้" หรือ "รับสิทธิ์โปรโมชั่น"
    const orderButtons = document.querySelectorAll('.order-btn');
    const orderModal = document.getElementById('orderModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const selectedMenuText = document.getElementById('selectedMenuText');

    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const menuName = btn.getAttribute('data-menu') || 'เครื่องดื่ม MELLOW CUP';
            selectedMenuText.textContent = `รายการที่เลือก: ${menuName}`;
            orderModal.classList.add('active');
        });
    });

    // ปิด Modal เมื่อกดปุ่มกากบาท หรือคลิกพื้นที่ว่างด้านนอก
    if (closeModalBtn && orderModal) {
        closeModalBtn.addEventListener('click', () => {
            orderModal.classList.remove('active');
        });

        orderModal.addEventListener('click', (e) => {
            if (e.target === orderModal) {
                orderModal.classList.remove('active');
            }
        });
    }
});