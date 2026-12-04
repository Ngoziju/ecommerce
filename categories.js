let menuList = document.getElementById("menuList");
let btn = document.getElementById("menuToggle");

function toggleMenu() {
    if (!menuList || !btn) return;

    const isOpen = menuList.classList.contains("open");

    if (isOpen) {
        menuList.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = '<i class="fa fa-bars"></i>';
    } else {
        menuList.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        btn.innerHTML = '<i class="fa fa-times"></i>';
    }
}

window.addEventListener("resize", () => {
    if (menuList && btn && window.innerWidth > 600) {
        menuList.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.innerHTML = '<i class="fa fa-bars"></i>';
    }
});
