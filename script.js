document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', () => {
        // Liga/Desliga a classe 'active' no menu e no próprio botão
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
});