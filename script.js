let menu = document.querySelector(".menu-links");
let menuIcon = document.querySelector(".menu-icon");

menuIcon.addEventListener('click', function () {
    menu.classList.toggle('active');
    menuIcon.classList.toggle('active');
})