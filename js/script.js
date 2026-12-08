/* header start */
const header = document.getElementById('header');
const menuIcon = document.getElementById('menu-icon');
const gnb = document.getElementById('gnb');

function setMenu(isOpen) {
    header.classList.toggle('open', isOpen);
    menuIcon.setAttribute('aria-expanded', isOpen);
    menuIcon.querySelector('.blind').textContent = isOpen ? '메뉴 닫기' : '메뉴 열기';
}

menuIcon.addEventListener('click', () => {
    setMenu(!header.classList.contains('open'));
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
});

gnb.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
});

// 태블릿 이상은 메뉴가 항상 노출되므로, 모바일에서 열어둔 채 화면을 넓히면 닫아준다.
const tabletUp = window.matchMedia('(min-width: 768px)');
tabletUp.addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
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
const heroDim = document.getElementById('heroDim');
const HERO_DIM_MAX = 0.6; // 비디오가 다 올라왔을 때 딤 투명도

function updateHero() {
    // 화면 높이만큼 스크롤할 때마다 한 단계씩 진행한다.
    const step = hero2.offsetHeight;
    const scrolled = -hero.getBoundingClientRect().top;
    const clamp = (value) => Math.min(Math.max(value, 0), 1);

    hero2.style.opacity = clamp(scrolled / step);
    // hero3가 올라온 정도(0~1)
    const rise = clamp(scrolled / step - 1);
    // hero3의 top이 화면 상단까지 남은 거리(px)
    const top = step * (1 - rise);
    // 너비: 0%에서 90%까지 커지고(top 200px), top 100px에서 100%가 된다.
    const width = top > 200
        ? 90 * (step - top) / (step - 200)
        : 90 + 10 * clamp((200 - top) / 100);

    hero3.style.transform = `translateY(${top}px)`;
    hero3.style.clipPath = `inset(0 ${(100 - width) / 2}%)`;
    heroDim.style.opacity = rise * HERO_DIM_MAX;
}

window.addEventListener('scroll', updateHero, { passive: true });
window.addEventListener('resize', updateHero);
updateHero();
/* hero end */

/* product start */
// 데이터는 js/products.js (CATEGORIES, PRODUCTS)
const tabList = document.getElementById('tabList');
const penSlide = document.getElementById('penSlide');
const penSwiperEl = document.getElementById('penSwiper');
const penImg = document.getElementById('penImg');
const colorList = document.getElementById('colorList');
const penPrice = document.getElementById('penPrice');
const penCategory = document.getElementById('penCategory');
const penName = document.getElementById('penName');

const productState = { category: Object.keys(CATEGORIES)[0], index: 0, color: 0 };
let penSwiper = null;

const getCategoryProducts = () => PRODUCTS.filter((p) => p.category === productState.category);

tabList.innerHTML = Object.entries(CATEGORIES)
    .map(([key, label]) => `<li role="presentation"><button type="button" class="tab" role="tab" data-category="${key}">${label}</button></li>`)
    .join('');

// 이미지가 없으면 칩 색상으로 임시 영역을 보여준다.
const penImageHTML = (product, color) => (color.image
    ? `<img class="pen-img" src="${color.image}" alt="${product.name} ${color.name}">`
    : `<div class="pen-img pen-img-temp" style="background:${color.chip}"></div>`);

// 데이터 순서(index)로 슬라이드 요소를 찾는다.
const getPenSlide = (index) => penImg.querySelector(`[data-index="${index}"]`);

// 탭이 바뀔 때마다 해당 카테고리 제품으로 슬라이드를 새로 만든다.
function buildPenSwiper() {
    tabList.querySelectorAll('.tab').forEach((tab) => {
        const isActive = tab.dataset.category === productState.category;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', isActive);
    });

    if (penSwiper) {
        penSwiper.destroy(true, true);
        penSwiper = null;
    }

    const products = getCategoryProducts();
    // 등록된 제품이 없는 탭은 슬라이드를 숨긴다.
    penSlide.hidden = products.length === 0;
    if (!products.length) return;

    penImg.innerHTML = products
        .map((p, i) => `<div class="swiper-slide pen-img-wrap" data-index="${i}">${penImageHTML(p, p.colors[0])}</div>`)
        .join('');

    penSwiper = new Swiper(penSwiperEl, {
        loop: products.length > 1, // 제품이 1개면 loop가 동작하지 않아 끈다.
        speed: 500,
        grabCursor: true, // 마우스 드래그로도 넘길 수 있다(터치 스와이프는 기본).
        watchOverflow: false, // 제품이 1개여도 화살표를 숨기지 않는다.
        navigation: { prevEl: '#penPrev', nextEl: '#penNext' },
        a11y: { enabled: false }, // 화살표 버튼의 alt 텍스트를 그대로 쓴다.
        on: {
            // loop에서는 슬라이드 DOM 순서가 바뀌므로 realIndex(데이터 순서)를 기준으로 한다.
            realIndexChange(swiper) {
                // 이전 슬라이드는 기본 색상으로 되돌리고, 새 슬라이드도 기본 색상부터 보여준다.
                const prev = products[swiper.previousRealIndex];
                if (prev && productState.color !== 0) {
                    getPenSlide(swiper.previousRealIndex).innerHTML = penImageHTML(prev, prev.colors[0]);
                }
                productState.index = swiper.realIndex;
                productState.color = 0;
                renderProduct();
            },
        },
    });

    productState.index = 0;
    productState.color = 0;
    renderProduct();
}

// 현재 슬라이드의 이미지·컬러칩·제품 정보를 갱신한다.
function renderProduct() {
    const product = getCategoryProducts()[productState.index];
    const color = product.colors[productState.color];

    getPenSlide(productState.index).innerHTML = penImageHTML(product, color);

    colorList.innerHTML = product.colors
        .map((c, i) => `<li><button type="button" class="color-chip${i === productState.color ? ' active' : ''}" data-color="${i}" style="background:${c.chip}" aria-pressed="${i === productState.color}"><span class="blind">${c.name}</span></button></li>`)
        .join('');

    penPrice.textContent = product.price.toLocaleString('ko-KR');
    penCategory.textContent = CATEGORIES[product.category];
    penName.textContent = product.name;
}

tabList.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    productState.category = tab.dataset.category;
    buildPenSwiper();
});

colorList.addEventListener('click', (e) => {
    const chip = e.target.closest('.color-chip');
    if (!chip) return;
    productState.color = Number(chip.dataset.color);
    renderProduct();
});

buildPenSwiper();
/* product end */
