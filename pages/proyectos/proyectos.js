    const menuIcon = document.getElementById("menu-icon");
    const sideMenu = document.getElementById("side-menu");
    const menuLinks = sideMenu.querySelectorAll("a");

    menuIcon.addEventListener("click", () => {
        menuIcon.querySelector(".menu-icon").classList.toggle("active");
        sideMenu.classList.toggle("active");
    });

    menuLinks.forEach(link => {
        link.addEventListener("click", () => {
            menuLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            sideMenu.classList.remove("active");
            menuIcon.querySelector(".menu-icon").classList.remove("active");
        });
    });