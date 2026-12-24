'use strict';

document.addEventListener("DOMContentLoaded", function () {

    /* --- 1. FLOATING CONTACT BUTTONS --- */
    const toggleContactBtn = document.getElementById('toggle-btn');
    const contactOptions = document.getElementById('contact-options');
    const toggleIcon = document.getElementById('toggle-icon');

    if (toggleContactBtn && contactOptions && toggleIcon) {
        toggleContactBtn.addEventListener('click', () => {
            const isHidden = contactOptions.classList.toggle('hidden');
            toggleIcon.classList.remove('fa-chevron-up', 'fa-chevron-down');
            toggleIcon.classList.add(isHidden ? 'fa-chevron-down' : 'fa-chevron-up');
            toggleContactBtn.setAttribute('aria-expanded', String(!isHidden));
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
        if (hamburgerMenu) hamburgerMenu.setAttribute('aria-expanded', 'true');
    }

    function closeSideMenu() {
        if (sideMenu) sideMenu.classList.remove('open');
        if (menuOverlay) menuOverlay.classList.remove('open');
        if (hamburgerMenu) hamburgerMenu.setAttribute('aria-expanded', 'false');
    }

    if (hamburgerMenu) hamburgerMenu.addEventListener('click', openSideMenu);
    if (closeMenu) closeMenu.addEventListener('click', closeSideMenu);
    if (menuOverlay) menuOverlay.addEventListener('click', closeSideMenu);

    const menuLinks = document.querySelectorAll('.side-menu-links a');
    menuLinks.forEach(link => {
        link.addEventListener('click', closeSideMenu);
    });

    /* --- 3. BOTTOM NAV ACTIVE STATE --- */
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');

    function setActiveBottomNav() {
        const hash = window.location.hash;
        const path = window.location.pathname.split('/').pop() || 'index.html';

        bottomNavItems.forEach(item => {
            const href = item.getAttribute('href') || '';
            let isActive = false;

            if (href.startsWith('#')) {
                isActive = href === hash;
            } else if (href.includes('#')) {
                const [page, pageHash] = href.split('#');
                isActive = page === path && ('#' + pageHash) === hash;
            } else {
                isActive = href === path;
            }

            item.classList.toggle('active', isActive);
        });
    }

    setActiveBottomNav();
    window.addEventListener('hashchange', setActiveBottomNav);

    /* --- 4. SERVICES ACCORDION --- */
    const accordionItems = document.querySelectorAll('.accordion-item');

    function closeItem(item) {
        item.classList.remove('open');
        const header = item.querySelector('.accordion-header');
        const body = item.querySelector('.accordion-body');
        if (header) header.setAttribute('aria-expanded', 'false');
        if (body) {
            body.style.maxHeight = '0px';
        }
    }

    function openItem(item) {
        item.classList.add('open');
        const header = item.querySelector('.accordion-header');
        const body = item.querySelector('.accordion-body');
        if (header) header.setAttribute('aria-expanded', 'true');
        if (body) {
            body.style.maxHeight = body.scrollHeight + 'px';
            body.addEventListener('transitionend', function handler(e) {
                if (e.propertyName !== 'max-height') return;
                if (item.classList.contains('open')) {
                    body.style.maxHeight = 'none';
                }
                body.removeEventListener('transitionend', handler);
            });
        }
    }

    accordionItems.forEach((item, index) => {
        const header = item.querySelector('.accordion-header');
        if (!header) return;

        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            accordionItems.forEach(other => {
                if (other !== item && other.classList.contains('open')) {
                    closeItem(other);
                }
            });
            if (isOpen) {
                closeItem(item);
            } else {
                openItem(item);
            }
        });

        header.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const next = accordionItems[(index + 1) % accordionItems.length];
                const nextHeader = next && next.querySelector('.accordion-header');
                if (nextHeader) nextHeader.focus();
            }
            if (e.key === 'ArrowUp') {
                e.preventDefault();
                const prev = accordionItems[(index - 1 + accordionItems.length) % accordionItems.length];
                const prevHeader = prev && prev.querySelector('.accordion-header');
                if (prevHeader) prevHeader.focus();
            }
        });
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            accordionItems.forEach(item => {
                if (item.classList.contains('open')) {
                    const body = item.querySelector('.accordion-body');
                    if (body && body.style.maxHeight !== 'none') {
                        body.style.maxHeight = body.scrollHeight + 'px';
                    }
                }
            });
        }, 150);
    });

    /* --- 5. DYNAMIC YEAR --- */
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

});
