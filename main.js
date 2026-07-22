const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active-link");
        }
    });

});


// part2//
const themeBtn = document.getElementById("theme-toggle-button");
const html = document.documentElement;


const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    html.classList.add("dark");
    themeBtn.setAttribute("aria-pressed", "true");
} else {
    html.classList.remove("dark");
    themeBtn.setAttribute("aria-pressed", "false");
}


themeBtn.addEventListener("click", () => {

    html.classList.toggle("dark");

    const isDark = html.classList.contains("dark");

    themeBtn.setAttribute("aria-pressed", isDark);

    localStorage.setItem("theme", isDark ? "dark" : "light");

});


// part3// ===================== Portfolio Filter =====================

const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {


        filterButtons.forEach((btn) => {

            btn.classList.remove(
                "active",
                "bg-linear-to-r",
                "from-primary",
                "to-secondary",
                "text-white"
            );

            btn.classList.add(
                "bg-white",
                "dark:bg-slate-800",
                "text-slate-600",
                "dark:text-slate-300"
            );

            btn.setAttribute("aria-pressed", "false");
        });


        button.classList.add(
            "active",
            "bg-linear-to-r",
            "from-primary",
            "to-secondary",
            "text-white"
        );

        button.classList.remove(
            "bg-white",
            "dark:bg-slate-800",
            "text-slate-600",
            "dark:text-slate-300"
        );

        button.setAttribute("aria-pressed", "true");

        const filter = button.dataset.filter;

        portfolioItems.forEach((item) => {

            if (filter === "all" || item.dataset.category === filter) {

                item.style.display = "block";

                setTimeout(() => {
                    item.style.opacity = "1";
                    item.style.transform = "scale(1)";
                }, 10);

            } else {

                item.style.opacity = "0";
                item.style.transform = "scale(0.9)";

                setTimeout(() => {
                    item.style.display = "none";
                }, 300);

            }

        });

    });

});



// part4 ================= Testimonials Carousel =================//
const carousel = document.getElementById("testimonials-carousel");
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
const indicators = document.querySelectorAll(".carousel-indicator");

let currentSlide = 0;

function getCardsPerView() {
    if (window.innerWidth >= 1024) {
        return 3;
    } else if (window.innerWidth >= 640) {
        return 2;
    } else {
        return 1;
    }
}

function updateCarousel() {

    const cardsPerView = getCardsPerView();
    const totalSlides = cards.length - cardsPerView + 1;

    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }

    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }


    const move = (100 / cardsPerView) * currentSlide;
    carousel.style.transform = `translateX(${move}%)`;


    indicators.forEach((indicator, index) => {

        if (index === currentSlide) {

            indicator.className =
                "carousel-indicator w-3 h-3 rounded-full bg-accent transition-all duration-300 hover:scale-125 cursor-pointer";

            indicator.setAttribute("aria-selected", "true");

        } else {

            indicator.className =
                "carousel-indicator w-3 h-3 rounded-full bg-slate-400 dark:bg-slate-600 transition-all duration-300 hover:scale-125 cursor-pointer";

            indicator.setAttribute("aria-selected", "false");

        }

    });

}


nextBtn.addEventListener("click", () => {
    currentSlide++;
    updateCarousel();
});


prevBtn.addEventListener("click", () => {
    currentSlide--;
    updateCarousel();
});


indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
        currentSlide = index;
        updateCarousel();
    });
});


window.addEventListener("resize", updateCarousel);


setInterval(() => {
    currentSlide++;
    updateCarousel();
}, 4000);


updateCarousel();



//part5 ================= Settings Sidebar =================

const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");


settingsToggle.addEventListener("click", () => {

    settingsSidebar.classList.remove("translate-x-full");
    settingsSidebar.classList.add("translate-x-0");

    settingsToggle.setAttribute("aria-expanded", "true");
    settingsSidebar.setAttribute("aria-hidden", "false");

});


closeSettings.addEventListener("click", closeSidebar);


function closeSidebar() {

    settingsSidebar.classList.remove("translate-x-0");
    settingsSidebar.classList.add("translate-x-full");

    settingsToggle.setAttribute("aria-expanded", "false");
    settingsSidebar.setAttribute("aria-hidden", "true");

}


document.addEventListener("click", (e) => {

    if (!settingsSidebar.contains(e.target) &&
        !settingsToggle.contains(e.target)
    ) {

        closeSidebar();

    }

}); //=== === === === === == Theme Colors === === === === === ==

const colorsGrid = document.getElementById("theme-colors-grid");


const themes = [{
        name: "Purple",
        primary: "#6366f1",
        secondary: "#8b5cf6",
        accent: "#ec4899"
    },

    {
        name: "Blue",
        primary: "#2563eb",
        secondary: "#06b6d4",
        accent: "#38bdf8"
    },

    {
        name: "Green",
        primary: "#16a34a",
        secondary: "#22c55e",
        accent: "#84cc16"
    },

    {
        name: "Orange",
        primary: "#f97316",
        secondary: "#fb923c",
        accent: "#facc15"
    }
];




themes.forEach((theme) => {

    const button = document.createElement("button");

    button.className =
        "w-12 h-12 rounded-full border-4 border-white shadow-lg hover:scale-110 transition";


    button.style.background =
        `linear-gradient(135deg, ${theme.primary}, ${theme.accent})`;


    button.setAttribute("aria-label", theme.name);


    button.addEventListener("click", () => {

        document.documentElement.style.setProperty(
            "--color-primary",
            theme.primary
        );

        document.documentElement.style.setProperty(
            "--color-secondary",
            theme.secondary
        );

        document.documentElement.style.setProperty(
            "--color-accent",
            theme.accent
        );


        localStorage.setItem(
            "colorTheme",
            JSON.stringify(theme)
        );

    });


    colorsGrid.appendChild(button);

});


const savedColorTheme = JSON.parse(
    localStorage.getItem("colorTheme")
);


if (savedColorTheme) {

    document.documentElement.style.setProperty(
        "--color-primary",
        savedColorTheme.primary
    );

    document.documentElement.style.setProperty(
        "--color-secondary",
        savedColorTheme.secondary
    );

    document.documentElement.style.setProperty(
        "--color-accent",
        savedColorTheme.accent
    );

} // ================= Fonts =================

const fontOptions = document.querySelectorAll(".font-option");


const fonts = {
    alexandria: "Alexandria",
    tajawal: "Tajawal",
    cairo: "Cairo"
};



const savedFont = localStorage.getItem("selectedFont");


if (savedFont) {

    document.body.style.fontFamily = savedFont;


    const savedFontName = savedFont
        .replace(/"/g, "")
        .split(",")[0]
        .trim()
        .toLowerCase();


    fontOptions.forEach((button) => {

        if (button.dataset.font === savedFontName) {

            button.classList.add("active");

        }

    });

}


fontOptions.forEach((button) => {

    button.addEventListener("click", () => {


        const selectedFont = fonts[button.dataset.font];



        document.documentElement.style.setProperty(
            "--font-main",
            `"${selectedFont}", sans-serif`
        );



        document.body.style.fontFamily =
            `"${selectedFont}", sans-serif`;




        localStorage.setItem(
            "selectedFont",
            `"${selectedFont}", sans-serif`
        );




        fontOptions.forEach((btn) => {

            btn.classList.remove("active");

        });




        button.classList.add("active");


    });

});

// part 6 ================= Scroll To Top =================

const scrollTopBtn = document.getElementById("scroll-to-top");




window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollTopBtn.classList.remove(
            "opacity-0",
            "invisible"
        );

        scrollTopBtn.classList.add(
            "opacity-100",
            "visible"
        );

    } else {

        scrollTopBtn.classList.remove(
            "opacity-100",
            "visible"
        );

        scrollTopBtn.classList.add(
            "opacity-0",
            "invisible"
        );

    }

});





scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
document.documentElement.style.getPropertyValue("--font-main")