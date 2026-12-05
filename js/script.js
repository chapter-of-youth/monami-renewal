/* header start */
const header = document.getElementById('header');
const menuIcon = document.getElementById('menu-icon');
const gnb = document.getElementById('gnb');

function setMenu(isOpen) {
    header.classList.toggle('open', isOpen);
    menuIcon.setAttribute('aria-expanded', isOpen);
    menuIcon.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
}

menuIcon.addEventListener('click', () => {
    setMenu(!header.classList.contains('open'));
});

menuIcon.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        menuIcon.click();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
});

gnb.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
});
/* header end */
