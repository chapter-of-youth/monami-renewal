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

// brand 섹션 top이 header 하단에 닿으면 일반 섹션용 header로 바꾼다.
const brand = document.getElementById('brand');

function updateHeader() {
    header.classList.toggle('scrolled', brand.getBoundingClientRect().top <= header.offsetHeight);
}

window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);
updateHeader();
/* header end */

/* hero start */
const hero = document.getElementById('hero');
const hero2 = document.getElementById('hero2');
const hero3 = document.getElementById('hero3');

function updateHero() {
    // 화면 높이만큼 스크롤할 때마다 한 단계씩 진행한다.
    const step = hero2.offsetHeight;
    const scrolled = -hero.getBoundingClientRect().top;
    const clamp = (value) => Math.min(Math.max(value, 0), 1);

    hero2.style.opacity = clamp(scrolled / step);
    // hero3의 top이 화면 상단까지 남은 거리(px)
    const top = step * (1 - clamp(scrolled / step - 1));
    // 너비: 0%에서 90%까지 커지고(top 200px), top 100px에서 100%가 된다.
    const width = top > 200
        ? 90 * (step - top) / (step - 200)
        : 90 + 10 * clamp((200 - top) / 100);

    hero3.style.transform = `translateY(${top}px)`;
    hero3.style.clipPath = `inset(0 ${(100 - width) / 2}%)`;
}

window.addEventListener('scroll', updateHero, { passive: true });
window.addEventListener('resize', updateHero);
updateHero();
/* hero end */

/* product start */
// 데이터는 js/products.js (CATEGORIES, PRODUCTS)
const tabList = document.getElementById('tabList');
const penSlide = document.getElementById('penSlide');
const penImg = document.getElementById('penImg');
const colorList = document.getElementById('colorList');
const penPrice = document.getElementById('penPrice');
const penCategory = document.getElementById('penCategory');
const penName = document.getElementById('penName');

const productState = { category: Object.keys(CATEGORIES)[0], index: 0, color: 0 };

const getCategoryProducts = () => PRODUCTS.filter((p) => p.category === productState.category);

tabList.innerHTML = Object.entries(CATEGORIES)
    .map(([key, label]) => `<li role="presentation"><button type="button" class="tab" role="tab" data-category="${key}">${label}</button></li>`)
    .join('');

function renderProduct() {
    tabList.querySelectorAll('.tab').forEach((tab) => {
        const isActive = tab.dataset.category === productState.category;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', isActive);
    });

    const products = getCategoryProducts();
    // 등록된 제품이 없는 탭은 슬라이드를 숨긴다.
    penSlide.hidden = products.length === 0;
    if (!products.length) return;

    const product = products[productState.index];
    const color = product.colors[productState.color];

    // 이미지가 없으면 칩 색상으로 임시 영역을 보여준다.
    penImg.innerHTML = color.image
        ? `<img class="pen-img" src="${color.image}" alt="${product.name} ${color.name}">`
        : `<div class="pen-img pen-img-temp" style="background:${color.chip}"></div>`;

    colorList.innerHTML = product.colors
        .map((c, i) => `<li><button type="button" class="color-chip${i === productState.color ? ' active' : ''}" data-color="${i}" style="background:${c.chip}" aria-label="${c.name}" aria-pressed="${i === productState.color}"></button></li>`)
        .join('');

    penPrice.textContent = product.price.toLocaleString('ko-KR');
    penCategory.textContent = CATEGORIES[product.category];
    penName.textContent = product.name;
}

function moveProduct(step) {
    const count = getCategoryProducts().length;
    if (!count) return;
    productState.index = (productState.index + step + count) % count;
    productState.color = 0;
    renderProduct();
}

tabList.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    productState.category = tab.dataset.category;
    productState.index = 0;
    productState.color = 0;
    renderProduct();
});

colorList.addEventListener('click', (e) => {
    const chip = e.target.closest('.color-chip');
    if (!chip) return;
    productState.color = Number(chip.dataset.color);
    renderProduct();
});

document.getElementById('penPrev').addEventListener('click', () => moveProduct(-1));
document.getElementById('penNext').addEventListener('click', () => moveProduct(1));

renderProduct();
/* product end */
