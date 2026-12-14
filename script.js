
document.addEventListener("DOMContentLoaded", function() {

    /* =========================================
       1. FLOATING CONTACT BUTTONS
    ========================================= */

    const toggleContactBtn = document.getElementById('toggle-btn');
    const contactOptions = document.getElementById('contact-options');
    const toggleIcon = document.getElementById('toggle-icon');

    if (toggleContactBtn && contactOptions) {

        toggleContactBtn.addEventListener('click', () => {

            contactOptions.classList.toggle('hidden');

            if (toggleIcon) {

                if (contactOptions.classList.contains('hidden')) {
                    toggleIcon.classList.replace(
                        'fa-chevron-down',
                        'fa-chevron-up'
                    );
                } else {
                    toggleIcon.classList.replace(
                        'fa-chevron-up',
                        'fa-chevron-down'
                    );
                }

            }

        });

    }


    /* =========================================
       2. SIDE MENU
    ========================================= */

    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sideMenu = document.getElementById('side-menu');
    const closeMenu = document.getElementById('close-menu');
    const menuOverlay = document.getElementById('menu-overlay');

    function openSideMenu() {

        if (sideMenu) {
            sideMenu.classList.add('open');
        }

        if (menuOverlay) {
            menuOverlay.classList.add('open');
        }

    }

    function closeSideMenu() {

        if (sideMenu) {
            sideMenu.classList.remove('open');
        }

        if (menuOverlay) {
            menuOverlay.classList.remove('open');
        }

    }

    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', openSideMenu);
    }

    if (closeMenu) {
        closeMenu.addEventListener('click', closeSideMenu);
    }

    if (menuOverlay) {
        menuOverlay.addEventListener('click', closeSideMenu);
    }


    // Close menu when a navigation link is clicked

    const menuLinks = document.querySelectorAll('.side-menu-links a');

    menuLinks.forEach(link => {

        link.addEventListener('click', closeSideMenu);

    });


    /* =========================================
       3. BOTTOM NAVIGATION
    ========================================= */

    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');

    bottomNavItems.forEach(item => {

        item.addEventListener('click', function() {

            const href = this.getAttribute('href') || '';

            // Only change highlight for same-page anchors

            if (href.startsWith('#')) {

                bottomNavItems.forEach(nav => {
                    nav.classList.remove('active');
                });

                this.classList.add('active');

            }

        });

    });


    /* =========================================
       4. SERVICES ACCORDION
    ========================================= */

    const accordionItems = document.querySelectorAll('.accordion-item');


    // Close an accordion section

    function closeItem(item) {

        item.classList.remove('active');

        const header = item.querySelector('.accordion-header');

        const body = item.querySelector('.accordion-body');

        if (header) {
            header.setAttribute('aria-expanded', 'false');
        }

        if (body) {
            body.style.maxHeight = '0px';
        }

    }


    // Open an accordion section

    function openItem(item) {

        item.classList.add('active');

        const header = item.querySelector('.accordion-header');

        const body = item.querySelector('.accordion-body');

        if (header) {
            header.setAttribute('aria-expanded', 'true');
        }

        if (body) {
            body.style.maxHeight = body.scrollHeight + 'px';
        }

    }


    // Add click behaviour to each accordion section

    accordionItems.forEach(item => {

        const header = item.querySelector('.accordion-header');

        if (!header) return;

        header.addEventListener('click', function() {

            const isOpen = item.classList.contains('active');

            // Close all sections first

            accordionItems.forEach(closeItem);

            // Open the clicked section if it was previously closed

            if (!isOpen) {

                openItem(item);

            }

        });

    });


    /* =========================================
       5. RESPONSIVE ACCORDION HEIGHT
    ========================================= */

    window.addEventListener('resize', function() {

        accordionItems.forEach(item => {

            if (item.classList.contains('active')) {

                const body = item.querySelector('.accordion-body');

                if (body) {

                    body.style.maxHeight = body.scrollHeight + 'px';

                }

            }

        });

    });


});
