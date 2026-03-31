document.addEventListener("DOMContentLoaded", () => {
    // Inicializa o Carrossel
    const swiper = new Swiper(".mySwiper", {
        loop: true,
        autoplay: { delay: 3500, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
        speed: 1000,
        grabCursor: true,
        // Garante que o swiper se ajuste ao container
        observer: true,
        observeParents: true,
    });
});