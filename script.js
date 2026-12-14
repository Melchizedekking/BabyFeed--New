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

    /* --- 2. SIDE MENU & DROPDOWN --- */
    const hamburgerMenu = document.getElementById('hamburger-menu');
    const sideMenu = document.getElementById('side-menu');
    const closeMenu = document.getElementById('close-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    
    const servicesToggle = document.getElementById('services-toggle');
    const servicesDropdown = servicesToggle ? servicesToggle.parentElement : null; 

    function openSideMenu() {
        if(sideMenu) sideMenu.classList.add('open');
        if(menuOverlay) menuOverlay.classList.add('open');
    }

    function closeSideMenu() {
        if(sideMenu) sideMenu.classList.remove('open');
        if(menuOverlay) menuOverlay.classList.remove('open');
        if(servicesDropdown) servicesDropdown.classList.remove('open'); 
    }

    if (hamburgerMenu) hamburgerMenu.addEventListener('click', openSideMenu);
    if (closeMenu) closeMenu.addEventListener('click', closeSideMenu);
    if (menuOverlay) menuOverlay.addEventListener('click', closeSideMenu);

    if (servicesToggle) {
        servicesToggle.addEventListener('click', function(e) {
            e.preventDefault();
            servicesDropdown.classList.toggle('open');
        });
    }

    // Close menu when links are clicked
    const menuLinks = document.querySelectorAll('.side-menu-links a:not(.dropdown-toggle)'); 
    menuLinks.forEach(link => {
        link.addEventListener('click', closeSideMenu);
    });

    /* --- 3. BOTTOM NAV --- */
    const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
    const bottomServicesBtn = document.getElementById('bottom-services-btn');
    
    if (bottomServicesBtn) {
        bottomServicesBtn.addEventListener('click', function() {
            openSideMenu();
            if(servicesDropdown) servicesDropdown.classList.add('open'); 
            
            bottomNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    }

    bottomNavItems.forEach(item => {
        if(item.id !== 'bottom-services-btn') {
            item.addEventListener('click', function() {
                bottomNavItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            });
        }
    });

    /* --- 4. EXPLORE SERVICES BUTTONS --- */
    const exploreServiceBtns = document.querySelectorAll('.explore-services-btn');
    exploreServiceBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            openSideMenu();
            if(servicesDropdown) servicesDropdown.classList.add('open');
            bottomNavItems.forEach(nav => nav.classList.remove('active'));
            if(bottomServicesBtn) bottomServicesBtn.classList.add('active');
        });
    });

});
