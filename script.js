function updateNavigationState(viewId) {
    const sectionMap = {
        "beranda": "beranda",
        "profil": "profil",
        "profil-detail": "profil",
        "profil-struktur": "profil",
        "profil-kepengurusan": "profil",
        "profil-karang-taruna": "profil",
        "profil-wilayah": "profil",
        "informasi": "informasi",
        "info-pengumuman": "informasi",
        "info-kegiatan": "informasi",
        "info-harian": "informasi",
        "info-artikel": "informasi",
        "info-kerja-bakti": "informasi",
        "layanan": "layanan",
        "layanan-wajib-lapor": "layanan",
        "layanan-kas": "layanan",
        "layanan-ambulans": "layanan",
        "layanan-pengaduan": "layanan",
        "galeri": "galeri",
        "kontak": "kontak"
    };

    const activeTarget = sectionMap[viewId] || viewId;
    document.querySelectorAll(".desktop-nav-link, .mobile-tab").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + activeTarget);
    });
}

const viewIds = [
    "beranda",
    "profil-struktur", "profil-kepengurusan", "profil-karang-taruna", "profil-wilayah",
    "info-pengumuman", "info-kegiatan", "info-harian", "info-artikel", "info-kerja-bakti", "info-detail",
    "layanan-wajib-lapor", "layanan-kas", "layanan-ambulans", "layanan-pengaduan",
    "dashboard-admin"
];

const parentViews = {
    "profil-struktur": "profil-detail",
    "profil-kepengurusan": "profil-detail",
    "profil-karang-taruna": "profil-detail",
    "profil-wilayah": "profil-detail",
    "info-pengumuman": "informasi",
    "info-kegiatan": "informasi",
    "info-harian": "informasi",
    "info-artikel": "informasi",
    "info-kerja-bakti": "informasi",
    "info-detail": "informasi",
    "layanan-wajib-lapor": "layanan",
    "layanan-kas": "layanan",
    "layanan-ambulans": "layanan",
    "layanan-pengaduan": "layanan",
    "dashboard-admin": "beranda"
};

function getUserRole() {
    return sessionStorage.getItem("rtRole");
}

function showView(viewId) {
    const target = document.getElementById(viewId);
    if (!target) return false;

    if (viewId === "dashboard-admin" && getUserRole() !== "admin") {
        window.location.href = "login.html?role=admin";
        return false;
    }

    const homeSections = document.querySelectorAll("main > section:not(.single-page-view)");
    homeSections.forEach(section => section.classList.add("d-none"));
    document.querySelectorAll(".single-page-view").forEach(section => section.classList.add("d-none"));

    if (viewId === "beranda") {
        homeSections.forEach(section => section.classList.remove("d-none"));
    } else {
        target.classList.remove("d-none");
    }

    updateNavigationState(viewId);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
}

function navigateTo(viewId) {
    if (!showView(viewId)) return;
    history.pushState({ view: viewId }, "", "#" + viewId);
}

function goBack(fallback) {
    if (history.state && history.state.view) {
        history.back();
        return;
    }
    navigateTo(fallback || "beranda");
}

function handleNavigation(event) {
    const link = event.target.closest("a[href]");
    if (!link) return;

    if (link.hasAttribute("data-back")) {
        event.preventDefault();
        const current = window.location.hash.substring(1);
        goBack(parentViews[current] || link.getAttribute("href").substring(1) || "beranda");
        return;
    }

    const href = link.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    if (link.hasAttribute("data-info-detail")) {
        event.preventDefault();
        document.getElementById("infoDetailCategory").textContent = link.dataset.category || "Informasi Warga";
        document.getElementById("infoDetailTitle").textContent = link.dataset.title || "Detail Informasi";
        document.getElementById("infoDetailDate").textContent = link.dataset.date || "";
        document.getElementById("infoDetailDescription").textContent = link.dataset.description || "";
        document.getElementById("infoDetailSchedule").textContent = link.dataset.date || "Sesuai informasi dari pengurus RT.";
        const detailImage = document.getElementById("infoDetailImage");
        const sourceImage = link.querySelector("img");
        if (detailImage) {
            if (sourceImage) {
                detailImage.src = sourceImage.getAttribute("src");
                detailImage.classList.remove("d-none");
            } else {
                detailImage.removeAttribute("src");
                detailImage.classList.add("d-none");
            }
        }
        navigateTo("info-detail");
        return;
    }

    const viewId = href.substring(1);
    if (viewIds.includes(viewId)) {
        event.preventDefault();
        navigateTo(viewId);
        return;
    }

    const homeSectionIds = ["profil", "profil-detail", "informasi", "layanan", "galeri", "kontak"];
    if (homeSectionIds.includes(viewId)) {
        const homeIsVisible = !document.getElementById("beranda").classList.contains("d-none");
        if (!homeIsVisible) {
            event.preventDefault();
            if (showView("beranda")) {
                history.pushState({ view: "beranda" }, "", "#beranda");
                setTimeout(() => {
                    document.getElementById(viewId)?.scrollIntoView({ behavior: "smooth" });
                }, 100);
            }
        } else {
            updateNavigationState(viewId);
        }
    }
}

document.addEventListener("click", handleNavigation);

window.addEventListener("popstate", () => {
    const viewId = window.location.hash.substring(1) || "beranda";
    if (viewIds.includes(viewId)) {
        showView(viewId);
    } else {
        showView("beranda");
        if (viewId) {
            setTimeout(() => document.getElementById(viewId)?.scrollIntoView({ behavior: "smooth" }), 100);
        }
    }
});

const initialView = window.location.hash.substring(1);
if (viewIds.includes(initialView)) {
    showView(initialView);
} else {
    showView("beranda");
    if (initialView) {
        setTimeout(() => document.getElementById(initialView)?.scrollIntoView({ behavior: "smooth" }), 100);
    }
}

const formKontak = document.getElementById("formKontak");

if (formKontak) {
    formKontak.addEventListener("submit", event => {
        event.preventDefault();

        if (!formKontak.checkValidity()) {
            formKontak.reportValidity();
            return;
        }

        const notification = document.getElementById("notifikasiKontak");

        if (notification) {
            notification.className = "alert alert-success";
            notification.textContent = "Pesan berhasil dikirim (simulasi frontend).";
        }

        formKontak.reset();
    });
}

document.addEventListener("submit", event => {
    const form = event.target.closest("form[data-demo-form]");

    if (!form) {
        return;
    }

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const notification = form.querySelector(".form-notification");

    if (notification) {
        notification.className = "alert alert-success form-notification mt-3";
        notification.textContent = "Pengajuan berhasil dikirim! Data Anda telah diterima oleh pengurus RT 005 / RW 003. Terima kasih.";
    }

    form.reset();
});

const formLogin = document.getElementById("formLogin");

if (formLogin) {
    const params = new URLSearchParams(window.location.search);
    const roleInput = document.getElementById("roleLogin");

    if (params.get("role") === "admin" && roleInput) {
        roleInput.value = "admin";
    }

    formLogin.addEventListener("submit", event => {
        event.preventDefault();

        if (!formLogin.checkValidity()) {
            formLogin.reportValidity();
            return;
        }

        const username = document.getElementById("usernameLogin").value.trim();
        const role = roleInput ? roleInput.value : "warga";

        if (!username) {
            return;
        }

        sessionStorage.setItem("rtRole", role);
        sessionStorage.setItem("rtUsername", username);

        if (role === "admin") {
            window.location.href = "index.html#dashboard-admin";
            return;
        }

        const destination = params.get("redirect") || "beranda";
        window.location.href = "index.html#" + encodeURIComponent(destination);
    });
}

const btnLogout = document.getElementById("btnLogout");

if (btnLogout) {
    btnLogout.addEventListener("click", () => {
        sessionStorage.removeItem("rtRole");
        sessionStorage.removeItem("rtUsername");
        window.location.href = "index.html#beranda";
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const themeButtons = document.querySelectorAll('.theme-toggle');

    const applyTheme = (theme) => {
        root.setAttribute('data-theme', theme);
        document.querySelectorAll('.theme-toggle').forEach(button => {
            const icon = button.querySelector('i');
            const dark = theme === 'dark';
            button.setAttribute('aria-label', dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
            button.setAttribute('title', dark ? 'Gunakan mode terang' : 'Gunakan mode gelap');
            if (icon) icon.className = dark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
        });
    };

    const savedTheme = localStorage.getItem('rtTheme') || 'light';
    applyTheme(savedTheme);

    themeButtons.forEach(button => {
        button.addEventListener('click', () => {
            const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            localStorage.setItem('rtTheme', nextTheme);
            applyTheme(nextTheme);
        });
    });

    const header = document.querySelector('.site-header');
    const updateNavbar = () => {
        if (!header) return;
        header.classList.toggle('is-scrolled', window.scrollY > 70);
    };
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();

    const mobileBar = document.querySelector('.mobile-tabbar');
    const mobileTabs = Array.from(document.querySelectorAll('.mobile-tab'));
    const updateMobileIndicator = () => {
        if (!mobileBar || !mobileTabs.length) return;
        const active = mobileBar.querySelector('.mobile-tab.active') || mobileTabs[0];
        mobileBar.style.setProperty('--active-index', Math.max(0, mobileTabs.indexOf(active)));
    };
    const updateActiveFromHash = () => {
        if (!mobileBar) return;
        const hash = (window.location.hash || '#beranda').slice(1);
        const aliases = {
            'info-pengumuman': 'informasi', 'info-kegiatan': 'informasi', 'info-harian': 'informasi',
            'info-artikel': 'informasi', 'info-kerja-bakti': 'informasi', 'info-detail': 'informasi',
            'layanan-wajib-lapor': 'layanan', 'layanan-kas': 'layanan',
            'layanan-ambulans': 'layanan', 'layanan-pengaduan': 'layanan',
            'profil-detail': 'profil', 'profil-struktur': 'profil', 'profil-kepengurusan': 'profil',
            'profil-karang-taruna': 'profil', 'profil-wilayah': 'profil'
        };
        const section = aliases[hash] || hash;
        mobileTabs.forEach(tab => tab.classList.toggle('active', tab.dataset.section === section));
        updateMobileIndicator();
    };
    mobileTabs.forEach(tab => tab.addEventListener('click', () => {
        mobileTabs.forEach(item => item.classList.remove('active'));
        tab.classList.add('active');
        updateMobileIndicator();
    }));
    window.addEventListener('hashchange', updateActiveFromHash);
    window.addEventListener('popstate', updateActiveFromHash);
    updateActiveFromHash();
});
