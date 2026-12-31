// Mobile menu and header shadow shared by the inner pages
(function () {
    const button = document.querySelector('.mobile-menu-btn');
    const links = document.querySelector('.nav-links');
    const nav = document.querySelector('.nav-container');
    button.addEventListener('click', () => links.classList.toggle('active'));
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-container') || e.target.closest('.nav-links a')) links.classList.remove('active');
    });
    window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));
})();
