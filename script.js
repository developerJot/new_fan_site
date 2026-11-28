(function () {
    const body = document.body;
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const langFrame = document.getElementById("langFrame");
    const megas = Array.from(document.querySelectorAll(".mega"));
    const topBtn = document.getElementById("top");
    const mqDesktop = window.matchMedia("(min-width: 992px)");

    /* The header is transparent only on pages that have a .top-hero (the home page).
       Every other page gets the solid header automatically. */
    const alwaysSolid = !document.querySelector(".top-hero");

    /* one place decides whether the page may scroll */
    function syncScrollLock() {
        const locked =
            body.classList.contains("menu-open") ||
            megas.some(m => m.classList.contains("is-open")) ||
            langFrame.classList.contains("is-open");
        body.classList.toggle("no-scroll", locked);
    }

    /* header: transparent over the hero, solid after a little scroll */
    function onScroll() {
        header.classList.toggle("is-solid", alwaysSolid || window.scrollY > 30);
        /* back-to-top button */
        topBtn.style.display = window.scrollY > window.innerHeight / 1.5 ? "grid" : "none";
    }

    function setMenu(open) {
        body.classList.toggle("menu-open", open);
        menuToggle.setAttribute("aria-expanded", open);
        syncScrollLock();
    }

    function closeMegas() {
        megas.forEach(m => m.classList.remove("is-open"));
        syncScrollLock();
    }

    function openMega(name) {
        setMenu(false);
        megas.forEach(m => m.classList.toggle("is-open", m.id === "mega-" + name));
        syncScrollLock();
    }

    function setLang(open) {
        langFrame.classList.toggle("is-open", open);
        syncScrollLock();
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    menuToggle.addEventListener("click", () => setMenu(!body.classList.contains("menu-open")));
    document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => setMenu(false)));

    document.querySelectorAll("[data-mega]").forEach(btn =>
        btn.addEventListener("click", () => openMega(btn.dataset.mega)));
    document.querySelectorAll("[data-close]").forEach(btn =>
        btn.addEventListener("click", closeMegas));

    document.querySelectorAll("[data-open-lang]").forEach(btn =>
        btn.addEventListener("click", () => setLang(true)));
    document.querySelector("[data-close-lang]").addEventListener("click", () => setLang(false));

    /* Escape closes everything; resizing up to desktop closes the mobile menu */
    document.addEventListener("keydown", e => {
        if (e.key !== "Escape") return;
        setLang(false);
        closeMegas();
        setMenu(false);
    });
    mqDesktop.addEventListener("change", e => { if (e.matches) setMenu(false); });

    /* smooth scroll to the top */
    topBtn.addEventListener("click", e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
})();


(function () {
    var topBtn = document.getElementById("top");

    // show the button after scrolling down a little
    function showHide() {
        topBtn.style.display = window.scrollY > window.innerHeight / 1.5 ? "grid" : "none";
    }
    window.addEventListener("scroll", showHide, { passive: true });
    showHide();

    // smooth scroll to the top
    topBtn.addEventListener("click", function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
})();






(function () {
    var video = document.getElementById("heroVideo");
    var mobile = window.matchMedia("(max-width: 991.98px)");

    var desktopClip = {
        src: "./img/home-video.mp4",
        poster: "https://images.pexels.com/videos/34586520/pexels-photo-34586520.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900&fit=crop"
    };
    var mobileClip = {
        src: "./img/home-video.mp4",
        poster: "https://images.pexels.com/videos/29624123/pexels-photo-29624123.jpeg?auto=compress&cs=tinysrgb&w=900&h=1600&fit=crop"
    };

    function setVideo() {
        var clip = mobile.matches ? mobileClip : desktopClip;
        var key = mobile.matches ? "mobile" : "desktop";
        if (video.dataset.clip === key) return;
        video.dataset.clip = key;
        video.poster = clip.poster;
        video.src = clip.src;
        video.play().catch(function () { });
    }

    setVideo();
    mobile.addEventListener("change", setVideo);
})();