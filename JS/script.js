const items = document.querySelectorAll('.has-sub');

items.forEach((li) => {
    const toggle = li.querySelector('.toggle');

    toggle.addEventListener('click', (e) => {
        e.preventDefault();

        const wasOpen = li.classList.contains('open');

        items.forEach((other) => other.classList.remove('open'));

        if (!wasOpen) li.classList.add('open');
    });
});

document.addEventListener('click', (e) => {
    if (!e.target.closest('.gnb')) {
        items.forEach((li) => li.classList.remove('open'));
    }
});


const gnb = document.querySelector('.gnb');
const hamburgerBtn = document.getElementById('hamburger-btn');

hamburgerBtn.addEventListener('click', () => {
    gnb.classList.toggle('open');
});

const menuLinks = document.querySelectorAll('.main a:not(.toggle)');

menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
        gnb.classList.remove('open');
        items.forEach((li) => li.classList.remove('open'));
    });
});

const modal = document.querySelector('#modal');
const mImg = document.querySelector('#m-img');
const mTitle = document.querySelector('#m-title');
const mDesc = document.querySelector('#m-desc');
const closeBtn = modal.querySelector('.close');
const cards = document.querySelectorAll('.card');

function openModal() {
    modal.classList.add('show');
}

function closeModal() {
    modal.classList.remove('show');
}

cards.forEach((card) => {
    card.addEventListener('click', () => {
        mTitle.textContent = card.dataset.title;
        mDesc.textContent = card.dataset.desc;
        mImg.src = card.dataset.img;
        mImg.alt = card.dataset.title;
        openModal();
    });
});

closeBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        items.forEach((li) => li.classList.remove('open'));
    }
});


const header = document.querySelector('.header');
const topBtn = document.querySelector('#top-btn');

window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 100);
    topBtn.classList.toggle('show', y > 500);
});

topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


AOS.init({
    duration: 800, 
    once: true,  
});
