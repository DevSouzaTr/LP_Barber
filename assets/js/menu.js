const btnMobile = document.getElementById("btn-mobile");

function toggleMenu() {
    const nav = document.getElementById("nav-mobile");

    nav.classList.toggle('active');
}

btnMobile.addEventListener("click",toggleMenu);

btnMobile.addEventListener("click", function () {
    this.classList.toggle("active");
});