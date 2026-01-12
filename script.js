    // Sequential animations with GSAP for the titles
    const tl = gsap.timeline();
    // First, animate "Make"
    tl.fromTo(
      ".title-1",
      { x: -60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power3.out"
      }
    );
    // Then animate "Make" out after a delay
    tl.to(".title-1", {
      x: 60,
      opacity: 0,
      duration: 0.5,
      delay: 0.5,
      ease: "power3.in"
    });
    // Then animate "The" and "Difference" together with a slight delay between them
    tl.fromTo(
      ".title-2",
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power3.out"
      }
    );
    tl.fromTo(
      ".title-3",
      { x: -40, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power3.out"
      },
      "-=0.4" // Slight overlap with previous animation
    );
    // Then animate them out
    tl.to([".title-2", ".title-3"], {
      x: 40,
      opacity: 0,
      duration: 0.5,
      delay: 0.9,
      stagger: 0.2,
      ease: "power3.in"
    });
    // Animate logo and menu after titles animation
    anime.timeline()
      .add({
        targets: ".logo, .menu",
        opacity: [0, 1],
        translateY: [50, 0],
        easing: "easeOutExpo",
        duration: 1500,
        delay: (el, i) => 4000 + 100 * i,
      });
    // Menu toggle with improved functionality
    const menuIcon = document.getElementById("menu-icon");
    const sideMenu = document.getElementById("side-menu");
    const menuOverlay = document.getElementById("menu-overlay");
    menuIcon.addEventListener("click", toggleMenu);
    menuOverlay.addEventListener("click", closeMenu);
    function toggleMenu() {
      menuIcon.classList.toggle("active");
      sideMenu.classList.toggle("active");
      menuOverlay.classList.toggle("active");
      // Prevent body scrolling when menu is open
      document.body.style.overflow = sideMenu.classList.contains("active") ? "hidden" : "";
    }
    function closeMenu() {
      menuIcon.classList.remove("active");
      sideMenu.classList.remove("active");
      menuOverlay.classList.remove("active");
      document.body.style.overflow = "";
    }
    // Link click handling
    const links = sideMenu.querySelectorAll("a");
    links.forEach((link) => {
      link.addEventListener("click", () => {
        // Remove active class from all links
        links.forEach((l) => l.classList.remove("active"));
        // Add active class to clicked link
        link.classList.add("active");
        // Close menu on mobile after clicking a link
        if (window.innerWidth <= 768) {
          closeMenu();
        }
      });
    });
    // Handle window resize to reset menu state on larger screens
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && sideMenu.classList.contains("active")) {
        closeMenu();
      }
    });