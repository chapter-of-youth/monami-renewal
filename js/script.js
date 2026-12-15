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
const heroVideo = document.getElementById('heroVideo');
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
    // 비디오는 화면에 올라오기 시작하면 재생하고, 다시 내려가면 멈춘다. (자동 재생이 막혀도 오류 없이 넘어간다.)
    if (rise > 0 && heroVideo.paused) heroVideo.play().catch(() => {});
    else if (rise === 0 && !heroVideo.paused) heroVideo.pause();
}

window.addEventListener('scroll', updateHero, { passive: true });
window.addEventListener('resize', updateHero);
updateHero();
/* hero end */

/* product start */
// 데이터는 js/products.js (CATEGORIES, PRODUCTS)
const tabList = document.getElementById('tabList');
const penCup = document.getElementById('penCup');
const cupPens = document.getElementById('cupPens');
const penEmpty = document.getElementById('penEmpty');
const penStage = document.getElementById('penStage');
const penArt = document.getElementById('penArt');
const penInfo = document.getElementById('penInfo');
const colorList = document.getElementById('colorList');
const penPrice = document.getElementById('penPrice');
const penCategory = document.getElementById('penCategory');
const penName = document.getElementById('penName');

const productState = { category: Object.keys(CATEGORIES)[0], index: 0, color: 0 };
const canHover = window.matchMedia('(hover: hover)');
const SWAP_MS = 160; // 제품이 바뀔 때 사라졌다 나타나는 시간
const CUP_SHAKE_TOP_IGNORE = 0.1; // 필통 클릭 시 위쪽 이 비율만큼은 흔들기로 인식하지 않는다.

const getCategoryProducts = () => PRODUCTS.filter((p) => p.category === productState.category);

tabList.innerHTML = Object.entries(CATEGORIES)
    .map(([key, label]) => `<li role="presentation"><button type="button" class="tab" role="tab" data-category="${key}">${label}</button></li>`)
    .join('');

// 이미지가 없으면 칩 색상으로 임시 영역을 보여준다.
const penImageHTML = (product, color, className) => (color.image
    ? `<img class="${className}" src="${color.image}" alt="">`
    : `<span class="${className} pen-img-temp" style="background:${color.chip}"></span>`);

/*
 * 필통 배치: 펜 개수에 맞춰 왼쪽→오른쪽 부채꼴로 꽂는다.
 * x: 필통 너비 기준 가운데 위치(%), r: 기울기(deg, 펜 이미지가 원래 오른쪽으로 기울어 있어 왼쪽 값을 크게 준다)
 * shuffle이면 칸 순서를 섞고 위치·기울기·겹침 순서를 조금씩 흔든다.
 */
function getCupLayout(count, shuffle) {
    const slots = Array.from({ length: count }, (_, i) => i);
    if (shuffle) {
        for (let i = count - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [slots[i], slots[j]] = [slots[j], slots[i]];
        }
    }
    const jitter = (range) => (shuffle ? (Math.random() - 0.5) * range : 0);
    return slots.map((slot, i) => {
        const t = count > 1 ? slot / (count - 1) : 0.5;
        return {
            x: 50 + 30 * t + jitter(5),
            r: -28 + 34 * t + jitter(10),
            z: shuffle ? 1 + Math.floor(Math.random() * count) : i + 1,
        };
    });
}

function applyCupLayout(shuffle) {
    const pens = cupPens.querySelectorAll('.cup-pen');
    getCupLayout(pens.length, shuffle).forEach((pos, i) => {
        pens[i].style.setProperty('--x', `${pos.x}%`);
        pens[i].style.setProperty('--r', `${pos.r}deg`);
        pens[i].style.setProperty('--z', pos.z);
    });
}

function clearLifted() {
    cupPens.querySelectorAll('.is-lifted').forEach((li) => li.classList.remove('is-lifted'));
}

// 현재 제품의 이미지·정보·컬러칩을 그린다.
function renderProduct() {
    const product = getCategoryProducts()[productState.index];
    const color = product.colors[productState.color];

    penArt.innerHTML = penImageHTML(product, color, 'pen-img');
    colorList.innerHTML = product.colors
        .map((c, i) => `<li><button type="button" class="color-chip${i === productState.color ? ' active' : ''}" data-color="${i}" style="background:${c.chip}" aria-pressed="${i === productState.color}"><span class="blind">${c.name}</span></button></li>`)
        .join('');
    penPrice.textContent = product.price.toLocaleString('ko-KR');
    penCategory.textContent = CATEGORIES[product.category];
    penName.textContent = product.name;

    markSelectedPen(productState.index);
}

// 필통에서 선택된 펜(제품)을 표시한다. 필통에는 제품당 대표 색상 펜 하나만 있으므로 컬러가 바뀌어도 그대로다.
function markSelectedPen(index) {
    cupPens.querySelectorAll('.cup-pen-btn').forEach((btn) => {
        const isSelected = Number(btn.dataset.index) === index;
        btn.classList.toggle('is-selected', isSelected);
        btn.setAttribute('aria-pressed', isSelected);
    });
}

// 제품이 바뀔 때는 오른쪽 영역이 잠깐 사라졌다가 새 내용으로 나타난다. 같은 제품의 다른 컬러는 바로 바뀐다.
let swapTimer = null;
function selectPen(index, colorIndex) {
    if (!canHover.matches) clearLifted(); // 터치는 선택하면 내려 놓는다. 마우스는 올린 채 유지된다.
    const isSwapping = penStage.classList.contains('is-swapping');
    if (index === productState.index && colorIndex === productState.color && !isSwapping) return;

    const sameProduct = index === productState.index && !isSwapping;
    productState.index = index;
    productState.color = colorIndex;
    if (sameProduct) {
        renderProduct();
        return;
    }
    penStage.classList.add('is-swapping');
    penInfo.classList.add('is-swapping');
    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
        renderProduct();
        penStage.classList.remove('is-swapping');
        penInfo.classList.remove('is-swapping');
    }, SWAP_MS);
    markSelectedPen(index); // 필통의 선택 표시는 바로 바꾼다.
}

// 탭이 바뀔 때마다 해당 카테고리 제품으로 필통을 새로 채운다.
function buildCup() {
    tabList.querySelectorAll('.tab').forEach((tab) => {
        const isActive = tab.dataset.category === productState.category;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', isActive);
    });

    const products = getCategoryProducts();
    // 등록된 제품이 없는 탭은 빈 필통과 안내 문구만 보여준다.
    penEmpty.hidden = products.length > 0;
    penStage.hidden = products.length === 0;
    penInfo.hidden = products.length === 0;
    clearTimeout(swapTimer);
    penStage.classList.remove('is-swapping');
    penInfo.classList.remove('is-swapping');

    // 필통에는 제품마다 대표 색상(첫 번째 컬러) 펜 하나만 꽂힌다.
    cupPens.innerHTML = products
        .map((p, i) => `<li class="cup-pen"><button type="button" class="cup-pen-btn" data-index="${i}" aria-pressed="false" aria-label="${p.name}">${penImageHTML(p, p.colors[0], 'cup-pen-img')}</button></li>`)
        .join('');
    applyCupLayout(false);
    if (!products.length) return;

    const main = products.findIndex((p) => p.main);
    productState.index = main === -1 ? 0 : main;
    productState.color = 0;
    renderProduct();
}

// 필통을 흔든다: 필통이 흔들리는 동안 펜들이 뒤섞인다.
function shakeCup() {
    clearLifted();
    penCup.classList.remove('is-shaking');
    void penCup.offsetWidth; // 애니메이션을 처음부터 다시 시작
    penCup.classList.add('is-shaking');
    setTimeout(() => applyCupLayout(true), 150);
}
penCup.addEventListener('animationend', () => penCup.classList.remove('is-shaking'));

/*
 * 펜 판정: 펜 이미지는 기울어진 투명 배경이라 상자(사각형) 기준으로 판정하면 겹친 펜이 서로 가린다.
 * 마우스 위치를 각 펜의 이미지 좌표로 되돌려서(회전·이동 역변환) 투명하지 않은 픽셀이 있는 펜만 대상으로 삼는다.
 * 위에 있는 펜(z-index)부터 검사한다. (file://로 열면 캔버스를 읽을 수 없어 이미지 상자 기준으로 판정한다.)
 */
const alphaCache = new Map();
function getAlphaData(img) {
    if (!img.complete || !img.naturalWidth) return null;
    if (alphaCache.has(img.src)) return alphaCache.get(img.src);
    let data = null;
    try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);
        data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    } catch (err) {
        data = null;
    }
    alphaCache.set(img.src, data);
    return data;
}

// 부모 좌표의 점 p를 el의 로컬 좌표로 바꾼다. (baseLeft/Top: 부모 상자의 offset 기준점)
function stepIn(p, el, baseLeft, baseTop) {
    const style = getComputedStyle(el);
    const [ox, oy] = style.transformOrigin.split(' ').map(parseFloat);
    const x = p.x - (el.offsetLeft - baseLeft) - ox;
    const y = p.y - (el.offsetTop - baseTop) - oy;
    const local = new DOMMatrix(style.transform).inverse().transformPoint(new DOMPoint(x, y));
    return { x: local.x + ox, y: local.y + oy };
}

function hitTestPen(clientX, clientY) {
    const rect = cupPens.getBoundingClientRect();
    const point = { x: clientX - rect.left, y: clientY - rect.top };
    const pens = [...cupPens.querySelectorAll('.cup-pen')]
        .map((li, i) => ({ li, i, z: Number(getComputedStyle(li).zIndex) || 0 }))
        .sort((a, b) => b.z - a.z || b.i - a.i);

    for (const { li } of pens) {
        const btn = li.firstElementChild;
        const art = btn.firstElementChild;
        const inBtn = stepIn(stepIn(point, li, 0, 0), btn, 0, 0);
        const p = stepIn(inBtn, art, btn.offsetLeft, btn.offsetTop);
        const w = art.offsetWidth;
        const h = art.offsetHeight;
        if (p.x < 0 || p.y < 0 || p.x >= w || p.y >= h) continue;
        if (art.tagName === 'IMG') {
            const data = getAlphaData(art);
            if (data) {
                const ix = Math.floor((p.x * data.width) / w);
                const iy = Math.floor((p.y * data.height) / h);
                if (data.data[(iy * data.width + ix) * 4 + 3] < 40) continue;
            }
        }
        return li;
    }
    return null;
}

function setLifted(li) {
    clearLifted();
    li.classList.add('is-lifted');
}

// 마우스: 펜 위에 올리면 꺼내지고, 다른 펜으로 옮기거나 필통을 벗어날 때까지 그대로 유지된다.
penCup.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || penCup.classList.contains('is-shaking')) return;
    const li = hitTestPen(e.clientX, e.clientY);
    if (li && !li.classList.contains('is-lifted')) setLifted(li);
});
penCup.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') clearLifted();
});

penCup.addEventListener('click', (e) => {
    if (penCup.classList.contains('is-shaking')) return;
    // 키보드(Enter·Space)로 누른 경우는 포커스된 펜 버튼 또는 숨김 흔들기 버튼이다.
    const isKey = e.detail === 0;
    const keyBtn = isKey ? e.target.closest('.cup-pen-btn') : null;
    const li = keyBtn ? keyBtn.parentElement : (isKey ? null : hitTestPen(e.clientX, e.clientY));
    if (!li) {
        // 필통 이미지 위쪽 10%는 비어 있는 영역이라 마우스·터치로 누른 경우 흔들지 않는다.
        if (!isKey) {
            const rect = penCup.getBoundingClientRect();
            if (e.clientY - rect.top < rect.height * CUP_SHAKE_TOP_IGNORE) return;
        }
        shakeCup(); // 필통 몸통 또는 숨김 버튼
        return;
    }
    // 터치 기기는 hover가 없으므로 첫 탭에 꺼내고, 한 번 더 누르면 선택한다.
    if (!keyBtn && !canHover.matches && !li.classList.contains('is-lifted')) {
        setLifted(li);
        return;
    }
    selectPen(Number(li.firstElementChild.dataset.index), 0);
});

// 키보드: 방향키로 펜을 눈에 보이는 가로 순서대로 오간다.
cupPens.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
    if (!step) return;
    const btns = [...cupPens.querySelectorAll('.cup-pen')]
        .sort((a, b) => parseFloat(a.style.getPropertyValue('--x')) - parseFloat(b.style.getPropertyValue('--x')))
        .map((li) => li.firstElementChild);
    const next = btns[btns.indexOf(document.activeElement) + step];
    if (!next) return;
    e.preventDefault();
    next.focus();
});

tabList.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (!tab) return;
    productState.category = tab.dataset.category;
    buildCup();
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

buildCup();
/* product end */
