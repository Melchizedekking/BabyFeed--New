document.addEventListener("DOMContentLoaded", function() {

    /* --- 1. FLOATING CONTACT BUTTONS --- */
    const toggleContactBtn = document.getElementById('toggle-btn');
    const contactOptions = document.getElementById('contact-options');
    const toggleIcon = document.getElementById('toggle-icon');

    if (toggleContactBtn && contactOptions) {
        toggleContactBtn.addEventListener('click', () => {
            contactOptions.classList.toggle('hidden');
            if (contactOptions.classList.contains('hidden')) {
                toggleIcon.classList.replace('fa-chevron-down', 'fa-chevron-up');
            } else {
                toggleIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
            }
        });
    }

    /* --- 2. SIDE MENU --- */
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sideMenu = document.getElementById('side-menu');
    const closeMenu = document.getElementById('close-menu');
    const menuOverlay = document.getElementById('menu-overlay');

    function openSideMenu() {
        if (sideMenu) sideMenu.classList.add('open');
        if (menuOverlay) menuOverlay.classList.add('open');
    }

    function closeSideMenu() {
        if (sideMenu) sideMenu.classList.remove('open');
        if (menuOverlay) menuOverlay.classList.remove('open');
    }

    if (hamburgerMenu) hamburgerMenu.addEventListener('click', openSideMenu);
    if (closeMenu) closeMenu.addEventListener('click', closeSideMenu);
    if (menuOverlay) menuOverlay.addEventListener('click', closeSideMenu);

    // Close menu when links are clicked (matters for same-page anchors like #about-me)
    const menuLinks = document.querySelectorAll('.side-menu-links a');
    menuLinks.forEach(link => {
        link.addEventListener('click', closeSideMenu);
    });

    /* --- 3. BOTTOM NAV (highlight for same-page anchor links) --- */
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    bottomNavItems.forEach(item => {
        item.addEventListener('click', function() {
            const href = this.getAttribute('href') || '';
            // Only switch the highlight for in-page anchors; real page links reload with their own active state
            if (href.startsWith('#')) {
                bottomNavItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    /* --- 4. SERVICES ACCORDION --- */
    const accordionItems = document.querySelectorAll('.accordion-item');

    function closeItem(item) {
        item.classList.remove('open');
        const header = item.querySelector('.accordion-header');
        const body = item.querySelector('.accordion-body');
        if (header) header.setAttribute('aria-expanded', 'false');
        if (body) body.style.maxHeight = null;
    }

    function openItem(item) {
        item.classList.add('open');
        const header = item.querySelector('.accordion-header');
        const body = item.querySelector('.accordion-body');
        if (header) header.setAttribute('aria-expanded', 'true');
        if (body) body.style.maxHeight = body.scrollHeight + 'px';
    }

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (!header) return;

        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            // Only one open at a time
            accordionItems.forEach(closeItem);
            if (!isOpen) openItem(item);
        });
    });

    // Keep the open row the right height if the screen size changes
    window.addEventListener('resize', () => {
        accordionItems.forEach(item => {
            if (item.classList.contains('open')) {
                const body = item.querySelector('.accordion-body');
                if (body) body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });

});
