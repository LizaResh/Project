function openMenu() {
    let burger = document.querySelector('.burger');
    let menu = document.querySelector('.header-contacts');
    let menuLinks = menu.querySelectorAll('.header-contacts__link');

    burger.addEventListener('click', () => {
        burger.classList.toggle('burger--active');
        menu.classList.toggle('header-contacts--open');
        document.body.classList.toggle('stop-scroll');
    });

    menuLinks.forEach((el) => {
        el.addEventListener('click', () => {
            burger.classList.remove('burger--active');
            menu.classList.remove('header-contacts--open');
            document.body.classList.remove('stop-scroll');
        });
    });
};

if (window.innerWidth <= 768) {
    openMenu();
}