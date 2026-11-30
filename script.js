
// ===============================
// NAVIGATION MENU
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Membuka dan menutup menu pada tampilan mobile
menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );

    // Mengubah ikon menu menjadi tanda silang
    const menuIcon = menuToggle.querySelector("i");

    menuIcon.classList.toggle("fa-bars", !isOpen);
    menuIcon.classList.toggle("fa-xmark", isOpen);
});


// Menutup menu setelah salah satu navigasi diklik
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");

        const menuIcon = menuToggle.querySelector("i");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    });
});


// Menutup menu menggunakan tombol Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu navigasi");

        const menuIcon = menuToggle.querySelector("i");

        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
    }
});



// ===============================
// ACTIVE NAVIGATION ON SCROLL
// ===============================

const sections = document.querySelectorAll("main section[id]");

// Mengambil seluruh bagian halaman dan menentukan navigasi aktif
function updateActiveNavigation() {
    const scrollPosition = window.scrollY;
    const markerPosition = window.innerHeight * 0.35;

    let currentSection = sections[0];

    sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop <= markerPosition) {
            currentSection = section;
        }
    });

    // Jika sudah sampai bagian paling bawah halaman,
    // aktifkan menu bagian terakhir
    if (
        window.innerHeight + scrollPosition >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = sections[sections.length - 1];
    }

    // Mengubah navigasi yang aktif
    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            `#${currentSection.id}`
        ) {
            link.classList.add("active");
        }
    });
}

// Memperbarui navigasi ketika halaman digulir
window.addEventListener("scroll", updateActiveNavigation);

// Memperbarui navigasi saat ukuran layar berubah
window.addEventListener("resize", updateActiveNavigation);

// Memperbarui navigasi saat halaman pertama kali dibuka
updateActiveNavigation();


// Mengaktifkan menu yang diklik secara langsung
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.forEach((item) => {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

