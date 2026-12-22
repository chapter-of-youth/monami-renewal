/* reveal start */
/*
 * 스크롤 등장 애니메이션: data-reveal 요소가 화면 아래 15% 선을 넘어 들어오면 한 번만 나타나게 한다. (css/style.css 참고)
 * - data-reveal-group이 같은 요소들은 하나가 들어오면 함께 시작한다. (순서는 각자의 --reveal-delay로 정한다)
 * - 다 나타나면 data-reveal을 떼어 요소 원래의 transition·opacity로 돌려놓는다. (예: 제품 교체 페이드 is-swapping)
 * - JS로 나중에 만든 요소는 observeReveals(감쌀 요소)로 등록한다.
 */
const reduceRevealMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// transition·animation 시간 목록("0.8s, 0.8s")에서 지연 + 시간이 가장 긴 값을 ms로 구한다.
function getRevealEndMs(el) {
    const style = getComputedStyle(el);
    const toMs = (value) => value.split(',').map((v) => parseFloat(v) * (v.trim().endsWith('ms') ? 1 : 1000));
    const longest = (durationList, delayList) => {
        const durations = toMs(durationList);
        const delays = toMs(delayList);
        return Math.max(...durations.map((d, i) => d + (delays[i] ?? delays[0] ?? 0)));
    };
    return Math.max(
        longest(style.transitionDuration, style.transitionDelay),
        longest(style.animationDuration, style.animationDelay),
    );
}

function finishReveal(el) {
    el.removeAttribute('data-reveal');
    el.removeAttribute('data-reveal-group');
    el.classList.remove('is-revealed');
}

function reveal(el) {
    if (reduceRevealMotion) {
        finishReveal(el);
        return;
    }
    el.classList.add('is-revealed');
    setTimeout(() => finishReveal(el), getRevealEndMs(el) + 100);
}

const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting || !entry.target.hasAttribute('data-reveal')) return;
            const { revealGroup } = entry.target.dataset;
            const targets = revealGroup
                ? document.querySelectorAll(`[data-reveal-group="${revealGroup}"]`)
                : [entry.target];
            targets.forEach((target) => {
                revealObserver.unobserve(target);
                reveal(target);
            });
        });
    }, { rootMargin: '0px 0px -15% 0px' })
    : null;

/*
 * drop은 등장 전 크게 확대(scale)돼 있어 감지 영역도 그만큼 커져 너무 일찍 걸린다.
 * 그래서 그룹에 속한 drop은 감지하지 않고, 같은 그룹의 다른 요소가 들어올 때 함께 시작한다.
 */
function observeReveals(scope = document) {
    scope.querySelectorAll('[data-reveal]').forEach((el) => {
        if (!revealObserver) finishReveal(el);
        else if (!el.matches('[data-reveal="drop"][data-reveal-group]')) revealObserver.observe(el);
    });
}

observeReveals();
/* reveal end */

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

// 딤(.header::after)을 누르면 클릭 대상이 header 자신이 되므로, 그때 메뉴를 닫는다.
header.addEventListener('click', (e) => {
    if (e.target === header && header.classList.contains('open')) setMenu(false);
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
const heroVideo = document.getElementById('heroVideo');
const HERO_DIM_MAX = 0.6; // 비디오가 다 올라왔을 때 딤 투명도
const HERO_HOLD = 0.5; // 비디오가 올라오기 전 서브 카피를 읽는 구간(화면 높이 기준). css의 .hero height와 함께 바꾼다.
const HERO_SUB_START = 0.99; // hero2가 이만큼(0~1) 나타나면 서브 카피 시작

function updateHero() {
    // 화면 높이만큼 스크롤할 때마다 한 단계씩 진행한다. (hero2와 hero3 사이에는 HERO_HOLD만큼 멈춘다.)
    const step = hero2.offsetHeight;
    const scrolled = -hero.getBoundingClientRect().top;
    const clamp = (value) => Math.min(Math.max(value, 0), 1);

    const dark = clamp(scrolled / step);
    hero2.style.opacity = dark;
    // 딤(90%)이 다 덮이면 서브 카피가 올라오고, 위로 되돌아가면 다시 숨는다.
    hero2.classList.toggle('show-sub', dark >= HERO_SUB_START);
    // hero3가 올라온 정도(0~1)
    const rise = clamp(scrolled / step - 1 - HERO_HOLD);
    // hero3의 top이 화면 상단까지 남은 거리(px)
    const top = step * (1 - rise);
    // 너비: 0%에서 90%까지 커지고(top 200px), top 100px에서 100%가 된다.
    const width = top > 200
        ? 90 * (step - top) / (step - 200)
        : 90 + 10 * clamp((200 - top) / 100);

    hero3.style.transform = `translateY(${top}px)`;
    hero3.style.clipPath = `inset(0 ${(100 - width) / 2}%)`;
    heroDim.style.opacity = rise * HERO_DIM_MAX;
    // 비디오는 화면에 올라오기 시작하면 재생하고, 다시 내려가면 멈춘다. (자동 재생이 막혀도 오류 없이 넘어간다.)
    if (rise > 0 && heroVideo.paused) heroVideo.play().catch(() => {});
    else if (rise === 0 && !heroVideo.paused) heroVideo.pause();
}

window.addEventListener('scroll', updateHero, { passive: true });
window.addEventListener('resize', updateHero);
updateHero();

// 메인 카피 손글씨 애니메이션
const COPY_SVG = 'img/hero/main-copy-stroke.svg';
const HERO_BG = 'img/hero/hero1-visual.png';
const HERO_BG_WAIT = 3000; // 배경 이미지를 기다리는 최대 시간(ms). index.html의 4초보다 짧아야 한다.
const HERO_BG_FADE = 1.2; // 배경 페이드인 시간(초). css의 .hero1::before transition과 함께 바꾼다.
const COPY_TOTAL = 3.2; // 간격을 포함한 전체 재생 시간(초)
const COPY_DELAY = 0.3; // 배경 페이드인이 끝난 뒤 쓰기 시작할 때까지 대기 시간(초)
const COPY_LETTER_GAP = 0.018; // 글자 사이
const COPY_WORD_GAP = 0.055; // 띄어쓰기
const COPY_LINE_GAP = 0.09; // 줄바꿈
// 글자별 획 수. 줄 > 단어 > 글자 순서
const COPY_STROKES = [
    [[3, 6, 7], [8, 3]], // 어쩌면 삶은
    [[3, 6, 2, 3, 3], [5, 2], [4, 4]], // 인생이라는 종이 위에
    [[6], [4, 4, 3, 3]], // 써 내려가는
    [[8, 3], [2, 4], [6, 7, 2, 4, 1]], // 펜의 기록 같습니다.
];
// SVG의 획 번호(Vector N)가 필순과 다른 곳만 옮긴다. '습'의 ㅂ: 오른쪽 세로획(118)을 왼쪽 세로획(115) 다음으로
const COPY_ORDER_FIX = { 118: 115.5 };

const isHeroScrolled = () => hero.getBoundingClientRect().top < 0;

// 글자가 끝나는 획 번호(몇 번째까지 그렸는지)마다 쉬는 시간을 정리한다.
function getCopyGaps() {
    const gaps = new Map();
    let count = 0;
    COPY_STROKES.forEach((line) => {
        line.forEach((word, w) => {
            word.forEach((strokes, i) => {
                count += strokes;
                const isWordEnd = i === word.length - 1;
                const isLineEnd = isWordEnd && w === line.length - 1;
                gaps.set(count, isLineEnd ? COPY_LINE_GAP : isWordEnd ? COPY_WORD_GAP : COPY_LETTER_GAP);
            });
        });
    });
    gaps.delete(count); // 마지막 글자 뒤에는 쉬지 않는다.
    return { gaps, count };
}

// 원본 SVG에서 화면에 보일 글씨(fill)와 마스크용 획(stroke)을 나눈다.
function parseCopy(text) {
    const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
    const paths = [...svg.querySelectorAll('path')];
    const letters = paths.filter((path) => !path.hasAttribute('stroke'));
    const order = (path) => {
        const number = Number(path.id.replace('Vector ', ''));
        return COPY_ORDER_FIX[number] || number;
    };
    const strokes = paths
        .filter((path) => path.hasAttribute('stroke'))
        .sort((a, b) => order(a) - order(b));

    if (!letters.length || strokes.length !== getCopyGaps().count) throw new Error('메인 카피 SVG의 획 수가 COPY_STROKES와 다릅니다.');
    strokes.forEach((path) => path.remove());
    letters.forEach((path) => path.removeAttribute('id'));
    svg.setAttribute('class', 'hero-copy');
    svg.setAttribute('aria-hidden', 'true');
    return { svg: document.importNode(svg, true), strokes: strokes.map((path) => document.importNode(path, true)) };
}

// 획이 그려지는 만큼만 글씨가 드러나도록 마스크를 씌우고, 순서대로 그린다.
function writeCopy(svg, strokes) {
    const NS = 'http://www.w3.org/2000/svg';
    const mask = document.createElementNS(NS, 'mask');
    const { width, height } = svg.viewBox.baseVal;
    Object.entries({ id: 'heroCopyMask', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width, height })
        .forEach(([key, value]) => mask.setAttribute(key, value));
    mask.append(...strokes);
    svg.prepend(mask);
    const letters = svg.querySelector('g');
    letters.setAttribute('mask', 'url(#heroCopyMask)');

    const lengths = strokes.map((path) => path.getTotalLength());
    strokes.forEach((path, i) => {
        path.removeAttribute('id');
        gsap.set(path, {
            attr: { fill: 'none', stroke: '#fff', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            strokeDasharray: lengths[i],
            strokeDashoffset: lengths[i],
            opacity: 0, // 둥근 획 끝이 시작 전에 점으로 보이지 않게 숨겨 둔다.
        });
    });

    const { gaps } = getCopyGaps();
    const gapTotal = [...gaps.values()].reduce((sum, gap) => sum + gap, 0);
    const lengthTotal = lengths.reduce((sum, length) => sum + length, 0);
    const secondsPerUnit = (COPY_TOTAL - gapTotal) / lengthTotal;

    const finishOnScroll = () => { if (isHeroScrolled()) timeline.progress(1); };
    const timeline = gsap.timeline({
        delay: HERO_BG_FADE + COPY_DELAY,
        onComplete() {
            window.removeEventListener('scroll', finishOnScroll);
            letters.removeAttribute('mask');
            mask.remove();
            document.documentElement.classList.remove('copy-writing'); // 글씨를 다 쓴 뒤 아래 라인이 나온다.
        },
    });
    let time = 0;
    strokes.forEach((path, i) => {
        const duration = lengths[i] * secondsPerUnit;
        timeline.set(path, { opacity: 1 }, time);
        timeline.to(path, { strokeDashoffset: 0, duration, ease: 'none' }, time);
        time += duration + (gaps.get(i + 1) || 0);
    });
    document.documentElement.classList.add('copy-writing');
    // 쓰는 도중 스크롤하면 hero2의 완성된 글씨와 겹치지 않게 바로 완성한다.
    window.addEventListener('scroll', finishOnScroll, { passive: true });
}

// 배경 이미지가 준비된 뒤 페이드인하도록 기다린다. 늦거나 실패해도 HERO_BG_WAIT 안에 넘어간다.
function waitHeroBg() {
    const image = new Image();
    image.src = HERO_BG;
    return Promise.race([
        image.decode().catch(() => {}),
        new Promise((resolve) => setTimeout(resolve, HERO_BG_WAIT)),
    ]);
}

async function initCopy() {
    const root = document.documentElement;
    const bgReady = waitHeroBg();
    try {
        if (!window.gsap) throw new Error('GSAP을 불러오지 못했습니다.');
        const response = await fetch(COPY_SVG);
        if (!response.ok) throw new Error(`메인 카피 SVG 응답 오류: ${response.status}`);
        const { svg, strokes } = parseCopy(await response.text());
        await bgReady;
        if (!root.classList.contains('copy-loading')) return; // 늦게 도착해 이미 텍스트가 보이면 그대로 둔다.

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const finished = svg.cloneNode(true);
        // 텍스트는 스크린리더용으로 남긴다.
        document.querySelectorAll('.hero-title-text').forEach((text) => text.classList.add('blind'));
        document.querySelector('.hero1 .hero-title').append(svg);
        document.querySelector('.hero2 .hero-title').append(finished);
        if (!reduceMotion && !isHeroScrolled()) writeCopy(svg, strokes);
    } catch (error) {
        console.warn(error);
        root.classList.remove('copy-writing');
    }
    root.classList.remove('copy-loading'); // 배경 페이드인이 시작된다.
}

initCopy();
/* hero end */

/* product start */
// 데이터는 js/products.js (CATEGORIES, PRODUCTS)
const tabList = document.getElementById('tabList');
const penThumbs = document.getElementById('penThumbs');
const penThumbList = document.getElementById('penThumbList');
const penEmpty = document.getElementById('penEmpty');
const penStage = document.getElementById('penStage');
const penArt = document.getElementById('penArt');
const penInfo = document.getElementById('penInfo');
const penColor = document.getElementById('penColor');
const colorList = document.getElementById('colorList');
const penInk = document.getElementById('penInk');
const inkList = document.getElementById('inkList');
const penSub = document.getElementById('penSub');
const penBuy = document.getElementById('penBuy');
const penPrice = document.getElementById('penPrice');
const penCategory = document.getElementById('penCategory');
const penName = document.getElementById('penName');

const productState = { category: Object.keys(CATEGORIES)[0], index: 0, color: 0 };
const COLOR_MAX = 5; // 바디·잉크 컬러를 보여줄 최대 개수. 넘으면 뒤에 ···를 붙인다.
const SWAP_MS = 160; // 제품이 바뀔 때 사라졌다 나타나는 시간
let thumbSwiper = null;

const getCategoryProducts = () => PRODUCTS.filter((p) => p.category === productState.category);

// 탭은 하나씩 아래에서 위로 나타난다. (data-reveal: 맨 위 reveal 참고)
tabList.innerHTML = Object.entries(CATEGORIES)
    .map(([key, label], i) => `<li role="presentation" data-reveal="up" data-reveal-group="product-tab" style="--reveal-delay: ${(i * 0.1).toFixed(1)}s"><button type="button" class="tab" role="tab" data-category="${key}">${label}</button></li>`)
    .join('');
observeReveals(tabList);

// colors가 없는 제품은 image 하나만 쓴다.
const getColors = (product) => (product.colors?.length ? product.colors : [{ image: product.image, chip: '#ccc' }]);

// 색상이 더 있다는 표시(누를 수 없음). COLOR_MAX를 넘거나 products.js에 more 값이 true일 때 붙인다.
const moreHTML = (list, more) => (list.length > COLOR_MAX || (more && list.length)
    ? '<li class="color-more"><span aria-hidden="true">···</span><span class="blind">외 다른 색상 있음</span></li>'
    : '');

// 이미지가 없으면 칩 색상으로 임시 영역을 보여준다.
const penImageHTML = (product, color, className) => (color.image
    ? `<img class="${className}" src="${color.image}" alt="">`
    : `<span class="${className} pen-img-temp" style="background:${color.chip}"></span>`);

// 현재 제품의 이미지·정보·컬러칩을 그린다.
function renderProduct() {
    const product = getCategoryProducts()[productState.index];
    const color = getColors(product)[productState.color];

    penArt.innerHTML = penImageHTML(product, color, 'pen-img');
    const colors = product.colors || [];
    penColor.hidden = colors.length === 0;
    colorList.innerHTML = colors
        .slice(0, COLOR_MAX)
        .map((c, i) => `<li><button type="button" class="color-chip${i === productState.color ? ' active' : ''}" data-color="${i}" style="background:${c.chip}" aria-pressed="${i === productState.color}"><span class="blind">${c.name}</span></button></li>`)
        .join('') + moreHTML(colors, product.colorsMore);
    // 잉크 색상은 선택 없이 정보만 보여준다.
    const inks = product.inks || [];
    penInk.hidden = inks.length === 0;
    inkList.innerHTML = inks
        .slice(0, COLOR_MAX)
        .map((ink) => `<li class="ink-item"><span class="ink-chip" style="background:${ink.chip}"></span>${ink.name}</li>`)
        .join('') + moreHTML(inks, product.inksMore);
    penSub.hidden = !product.sub;
    if (product.sub) {
        penSub.src = product.sub;
        penSub.style.objectPosition = `center ${product.subY || '50%'}`;
        penSub.alt = `${product.name} 제품 이미지`;
    }
    penBuy.href = product.link || '#none';
    if (product.link) {
        penBuy.target = '_blank';
        penBuy.rel = 'noopener';
    } else {
        penBuy.removeAttribute('target');
        penBuy.removeAttribute('rel');
    }
    penPrice.textContent = product.price.toLocaleString('ko-KR');
    penCategory.textContent = CATEGORIES[product.category];
    penName.textContent = product.name;

    markActiveThumb(productState.index);
}

// 선택된 제품의 썸네일을 표시한다. 썸네일은 대표 색상(첫 번째 컬러)이라 컬러가 바뀌어도 그대로다.
function markActiveThumb(index) {
    penThumbList.querySelectorAll('.pen-thumb-btn').forEach((btn) => {
        const isActive = Number(btn.dataset.index) === index;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive);
    });
}

// 제품이 바뀔 때는 펜·정보 영역이 잠깐 사라졌다가 새 내용으로 나타난다.
let swapTimer = null;
function selectPen(index) {
    if (index === productState.index) return;
    productState.index = index;
    productState.color = 0;
    penStage.classList.add('is-swapping');
    penInfo.classList.add('is-swapping');
    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
        renderProduct();
        penStage.classList.remove('is-swapping');
        penInfo.classList.remove('is-swapping');
    }, SWAP_MS);
    markActiveThumb(index); // 썸네일 표시는 바로 바꾼다.
}

// 탭이 바뀔 때마다 해당 카테고리 제품으로 썸네일을 새로 만든다.
function buildThumbs() {
    tabList.querySelectorAll('.tab').forEach((tab) => {
        const isActive = tab.dataset.category === productState.category;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', isActive);
    });

    if (thumbSwiper) {
        thumbSwiper.destroy(true, true);
        thumbSwiper = null;
    }
    clearTimeout(swapTimer);
    penStage.classList.remove('is-swapping');
    penInfo.classList.remove('is-swapping');

    const products = getCategoryProducts();
    // 등록된 제품이 없는 탭은 안내 문구만 보여준다.
    penEmpty.hidden = products.length > 0;
    penThumbs.hidden = products.length === 0;
    penStage.hidden = products.length === 0;
    penInfo.hidden = products.length === 0;
    penThumbList.innerHTML = products
        .map((p, i) => `<li class="swiper-slide pen-thumb"><button type="button" class="pen-thumb-btn" data-index="${i}" aria-pressed="false" aria-label="${p.name}">${penImageHTML(p, getColors(p)[0], 'pen-thumb-img')}</button></li>`)
        .join('');
    if (!products.length) return;

    const main = products.findIndex((p) => p.main);
    productState.index = main === -1 ? 0 : main;
    productState.color = 0;
    renderProduct();
    createThumbSwiper();
}

/*
 * 썸네일 슬라이드: 1024 미만은 가로, 1024부터는 세로.
 * breakpoints로 direction을 바꾸면 창 크기를 줄일 때 세로 때의 인라인 스타일이 남으므로,
 * 방향은 만들 때 정하고 1024 경계를 넘으면 새로 만든다.
 */
const desktopUp = window.matchMedia('(min-width: 1024px)');

function createThumbSwiper() {
    if (thumbSwiper) {
        thumbSwiper.destroy(true, true);
        thumbSwiper = null;
    }
    thumbSwiper = new Swiper(penThumbs, {
        direction: desktopUp.matches ? 'vertical' : 'horizontal',
        slidesPerView: 'auto', // 썸네일 크기는 CSS(--thumb)로 정한다.
        spaceBetween: 8,
        centerInsufficientSlides: true, // 썸네일이 다 보이면 가운데에 모은다.
        grabCursor: true,
        initialSlide: productState.index,
        navigation: { prevEl: '#thumbPrev', nextEl: '#thumbNext' }, // 세로 슬라이드(1024~)에서만 보인다.
        a11y: { enabled: false }, // 썸네일 버튼의 aria 속성을 그대로 쓴다.
        breakpoints: {
            768: { spaceBetween: 12 },
        },
    });
}

desktopUp.addEventListener('change', () => {
    if (thumbSwiper) createThumbSwiper();
});

// 드래그로 넘긴 경우에는 Swiper가 click을 막아 주므로 제품이 바뀌지 않는다.
penThumbList.addEventListener('click', (e) => {
    const btn = e.target.closest('.pen-thumb-btn');
    if (!btn) return;
    const index = Number(btn.dataset.index);
    selectPen(index);
    thumbSwiper.slideTo(Math.max(index - 1, 0)); // 앞 썸네일도 하나 보이게 해 양쪽으로 이동할 수 있게 한다.
});

// 키보드로 이동하면 포커스된 썸네일이 보이게 넘긴다. (브라우저가 자동으로 스크롤한 값은 Swiper 위치와 어긋나므로 되돌린다.)
penThumbList.addEventListener('focusin', (e) => {
    if (!e.target.matches('.pen-thumb-btn:focus-visible')) return;
    penThumbs.scrollTo(0, 0);
    thumbSwiper.slideTo(Math.max(Number(e.target.dataset.index) - 1, 0));
});

tabList.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    productState.category = tab.dataset.category;
    buildThumbs();
});

/*
 * 탭 리스트 마우스 드래그: 터치는 브라우저 기본 스크롤(overflow-x: auto)을 쓰고, 마우스만 직접 스크롤한다.
 * TAB_DRAG_MIN(px) 넘게 움직이면 드래그로 보고, 놓을 때 탭이 눌리지 않게 클릭을 막는다.
 */
const TAB_DRAG_MIN = 5;
let tabDrag = null; // { startX, startLeft, moved }

tabList.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if (tabList.scrollWidth <= tabList.clientWidth) return; // 탭이 다 보이면 끌 필요가 없다.
    tabDrag = { startX: e.clientX, startLeft: tabList.scrollLeft, moved: false };
});

// 리스트 밖으로 나가도 이어지도록 window에서 받는다.
window.addEventListener('pointermove', (e) => {
    if (!tabDrag || e.pointerType !== 'mouse') return;
    const distance = e.clientX - tabDrag.startX;
    if (!tabDrag.moved && Math.abs(distance) <= TAB_DRAG_MIN) return;
    tabDrag.moved = true;
    tabList.classList.add('is-dragging');
    tabList.scrollLeft = tabDrag.startLeft - distance;
});

function endTabDrag() {
    if (!tabDrag) return;
    tabDrag = null;
    // click은 pointerup 다음에 발생하므로, 클릭을 막은 뒤에 드래그 상태를 푼다.
    setTimeout(() => tabList.classList.remove('is-dragging'), 0);
}
window.addEventListener('pointerup', endTabDrag);
window.addEventListener('pointercancel', endTabDrag);
window.addEventListener('blur', endTabDrag);

tabList.addEventListener('click', (e) => {
    if (tabList.classList.contains('is-dragging')) e.stopPropagation();
}, true);

colorList.addEventListener('click', (e) => {
    const chip = e.target.closest('.color-chip');
    if (!chip) return;
    productState.color = Number(chip.dataset.color);
    renderProduct();
});

buildThumbs();

/*
 * 제품 이미지 미리 불러오기: 썸네일·컬러칩을 눌렀을 때 이미지를 기다리지 않게 한다.
 * 첫 화면이 느려지지 않도록 페이지 로딩이 끝난 뒤, 보고 있는 탭의 제품부터 PRELOAD_COUNT개씩 불러온다.
 */
const PRELOAD_COUNT = 4;
const preloadedImages = []; // 불러온 이미지가 메모리에서 지워지지 않게 담아 둔다.

function preloadProducts() {
    const current = getCategoryProducts();
    const others = PRODUCTS.filter((p) => !current.includes(p));
    const getImages = (p) => [getColors(p)[0].image, p.sub, ...getColors(p).slice(1, COLOR_MAX).map((c) => c.image)];
    const queue = [...new Set([...current, ...others].flatMap(getImages).filter(Boolean))];

    const loadNext = () => {
        if (!queue.length) return;
        const image = new Image();
        image.onload = loadNext;
        image.onerror = loadNext; // 실패한 이미지는 건너뛴다.
        image.src = queue.shift();
        preloadedImages.push(image);
    };
    for (let i = 0; i < PRELOAD_COUNT; i += 1) loadNext();
}

if (document.readyState === 'complete') preloadProducts();
else window.addEventListener('load', preloadProducts, { once: true });
/* product end */
