'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* 1. Floating contact buttons */
    const toggleBtn = document.getElementById('toggle-btn');
    const options = document.getElementById('contact-options');
    const icon = document.getElementById('toggle-icon');

    if (toggleBtn && options && icon) {
        toggleBtn.setAttribute('aria-label', 'Show or hide contact options');
        toggleBtn.setAttribute('aria-expanded', 'true');
        toggleBtn.addEventListener('click', () => {
            const hidden = options.classList.toggle('hidden');
            icon.classList.toggle('fa-chevron-up', hidden);
            icon.classList.toggle('fa-chevron-down', !hidden);
            toggleBtn.setAttribute('aria-expanded', String(!hidden));
        });
    }

    /* 2. Side menu (mobile) */
    const hamburger = document.getElementById('hamburger-menu');
    const sideMenu = document.getElementById('side-menu');
    const closeBtn = document.getElementById('close-menu');
    const overlay = document.getElementById('menu-overlay');

    function setMenu(open) {
        sideMenu?.classList.toggle('open', open);
        overlay?.classList.toggle('open', open);
        hamburger?.setAttribute('aria-expanded', String(open));
    }

    [[hamburger, true], [closeBtn, false]].forEach(([el, open]) => {
        if (!el) return;
        el.setAttribute('role', 'button');
        el.setAttribute('tabindex', '0');
        el.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
        el.addEventListener('click', () => setMenu(open));
        el.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setMenu(open);
            }
        });
    });

    overlay?.addEventListener('click', () => setMenu(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    document.querySelectorAll('.side-menu-links a').forEach(a =>
        a.addEventListener('click', () => setMenu(false)));
    window.matchMedia('(min-width: 1024px)').addEventListener('change', () => setMenu(false));

    /* 3. Desktop menu, copied from the side menu */
    const navbar = document.querySelector('.navbar');
    const links = document.querySelector('.side-menu-links');
    if (navbar && links) {
        const nav = document.createElement('nav');
        nav.className = 'desktop-nav';
        nav.appendChild(links.cloneNode(true));
        nav.firstChild.className = '';
        nav.querySelectorAll('a').forEach(a => a.classList.add('side-menu-link'));
        navbar.appendChild(nav);
        nav.querySelectorAll('a').forEach(a => {
            a.style.display = 'flex';
            a.style.alignItems = 'center';
            a.style.textDecoration = 'none';
            a.style.color = 'inherit';
            a.style.fontWeight = '600';
        });
    }

    /* 4. Bottom nav active state */
    const bottomItems = document.querySelectorAll('.bottom-nav-item');

    function setActive() {
        const page = window.location.pathname.split('/').pop() || 'index.html';
        const current = window.location.hash;
        bottomItems.forEach(item => {
            const [target, hash] = (item.getAttribute('href') || '').split('#');
            const samePage = !target || target === page;
            const active = samePage && (hash ? '#' + hash === current : !current);
            item.classList.toggle('active', active);
        });
    }

    setActive();
    window.addEventListener('hashchange', setActive);

    /* 5. Services accordion */
    const items = [...document.querySelectorAll('.accordion-item')];

    function setItem(item, open) {
        const header = item.querySelector('.accordion-header');
        const body = item.querySelector('.accordion-body');
        item.classList.toggle('open', open);
        header?.setAttribute('aria-expanded', String(open));
        if (!body) return;
        body.inert = !open;
        if (open) {
            body.style.maxHeight = body.scrollHeight + 'px';
        } else {
            body.style.maxHeight = body.scrollHeight + 'px';
            body.offsetHeight; // lets the closing animation run
            body.style.maxHeight = '0px';
        }
    }

    items.forEach((item, i) => {
        const header = item.querySelector('.accordion-header');
        const body = item.querySelector('.accordion-body');
        if (!header || !body) return;
        body.inert = true;

        body.addEventListener('transitionend', e => {
            if (e.target === body && item.classList.contains('open')) {
                body.style.maxHeight = 'none';
            }
        });

        header.addEventListener('click', () => {
            const open = !item.classList.contains('open');
            items.forEach(other => {
                if (other !== item && other.classList.contains('open')) setItem(other, false);
            });
            setItem(item, open);
        });

        header.addEventListener('keydown', e => {
            const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
            if (!step) return;
            e.preventDefault();
            items[(i + step + items.length) % items.length]
                .querySelector('.accordion-header')?.focus();
        });
    });

    /* 6. Year */
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
});
