document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('header');
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id], footer[id]');

    const orderModal = document.getElementById('orderModal');
    const closeModal = document.getElementById('closeModal');
    const modalSelectedText = document.getElementById('modalSelectedText');
    const orderTriggers = document.querySelectorAll('.order-trigger');

    // 1. เปิด-ปิดเมนูมือถือ (Hamburger Menu)
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('is-open');
            hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
        });

        // ปิดเมนูอัตโนมัติเมื่อคลิกลิงก์หรือปุ่มในเมนูบนมือถือ
        navMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('is-open');
                hamburgerBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2. เปลี่ยนเงา Header และไฮไลต์เมนูตาม Section ที่กำลังดูอยู่
    const handleScroll = () => {
        if (window.scrollY > 30) {
            header.classList.add('is-scrolled');
        } else {
            header.classList.remove('is-scrolled');
        }

        let currentId = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentId = section.getAttribute('id');
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // 3. เปิดหน้าต่าง Modal เมื่อกดปุ่มสั่งเมนูหรือรับสิทธิ์โปรโมชั่น
    orderTriggers.forEach((button) => {
        button.addEventListener('click', () => {
            const itemName = button.getAttribute('data-item') || 'เครื่องดื่ม MELLOW-CUP';
            modalSelectedText.textContent = itemName;
            orderModal.classList.add('is-open');
            orderModal.setAttribute('aria-hidden', 'false');
        });
    });

    // ปิดหน้าต่าง Modal
    const hideModal = () => {
        orderModal.classList.remove('is-open');
        orderModal.setAttribute('aria-hidden', 'true');
    };

    if (closeModal && orderModal) {
        closeModal.addEventListener('click', hideModal);

        orderModal.addEventListener('click', (event) => {
            if (event.target === orderModal) {
                hideModal();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && orderModal.classList.contains('is-open')) {
                hideModal();
            }
        });
    }
});