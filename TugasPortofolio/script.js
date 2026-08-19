// Navigasi Scrollspy (Sorot link navbar aktif saat di-scroll)
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(sec => {
        const secTop = sec.offsetTop - 150;
        const secHeight = sec.offsetHeight;
        if (scrollY >= secTop && scrollY < secTop + secHeight) {
            current = sec.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Animasi Muncul untuk Elemen Sekolah dan Projek saat di-scroll
const divSekolah = document.querySelectorAll('.sekolah');
const divProject = document.querySelectorAll('.p');

function checkElements() {
    const triggerBottom = window.innerHeight * 0.88;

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

window.addEventListener('scroll', checkElements);
window.addEventListener('load', checkElements);
checkElements();