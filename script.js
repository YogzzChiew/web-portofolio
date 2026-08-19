// --- 1. Toggle Hamburger Menu (Mobile Navigation) ---
const menuIcon = document.getElementById('menu-icon');
const navLinksContainer = document.getElementById('nav-links');
const navLinks = document.querySelectorAll('header nav a');

if (menuIcon && navLinksContainer) {
    menuIcon.addEventListener('click', () => {
        menuIcon.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });

    // Tutup menu saat salah satu link diklik
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuIcon.classList.remove('active');
            navLinksContainer.classList.remove('active');
        });
    });

    // Tutup menu jika pengguna mengklik di luar area navigasi
    document.addEventListener('click', (e) => {
        if (!menuIcon.contains(e.target) && !navLinksContainer.contains(e.target)) {
            menuIcon.classList.remove('active');
            navLinksContainer.classList.remove('active');
        }
    });
}

// --- 2. Navigasi Scrollspy (Sorot link aktif saat scroll) ---
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(sec => {
        const secTop = sec.offsetTop - 120;
        const secHeight = sec.offsetHeight;
        if (scrollY >= secTop && scrollY < secTop + secHeight) {
            current = sec.getAttribute('id');
        }
    });

    if (current) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
}, { passive: true });

// --- 3. Animasi Muncul Halus saat Elemen Masuk Viewport ---
const divSekolah = document.querySelectorAll('.sekolah');
const divProject = document.querySelectorAll('.p');

function checkElements() {
    const triggerBottom = window.innerHeight * 0.90;

    divSekolah.forEach(d => {
        const divTop = d.getBoundingClientRect().top;
        if (divTop < triggerBottom) {
            d.classList.add('show');
        } else {
            d.classList.remove('show');
        }
    });

    divProject.forEach(pro => {
        const pTop = pro.getBoundingClientRect().top;
        if (pTop < triggerBottom) {
            pro.classList.add('show');
        } else {
            pro.classList.remove('show');
        }
    });
}

window.addEventListener('scroll', checkElements, { passive: true });
window.addEventListener('resize', checkElements, { passive: true });
window.addEventListener('load', checkElements);
checkElements();