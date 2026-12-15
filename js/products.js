/*
 * 제품 등록 시트
 * - CATEGORIES: product 섹션 탭. key는 제품의 category 값과 맞춘다.
 * - PRODUCTS: 탭별 제품. 배열 순서대로 썸네일이 놓인다.
 *   main   : true면 처음 화면에서 선택되어 있는 제품 (없으면 첫 번째 제품)
 *   colors[].chip  : 컬러 칩 색상
 *   colors[].image : 해당 색상의 펜 이미지 경로 (비워두면 칩 색상으로 임시 영역 표시)
 *   inks[]         : 잉크 색상 (name: 이름, chip: 칩 색상). 잉크가 없는 제품은 빼면 항목이 숨겨진다.
 *   sub            : 잉크 색상과 BUY NOW 사이에 보여줄 작은 이미지 경로 (없으면 숨겨진다)
 *   subY           : 작은 이미지에서 보여줄 세로 위치 (0%: 맨 위 ~ 100%: 맨 아래, 없으면 50%)
 *   link           : BUY NOW를 누르면 새 창으로 열리는 구매 페이지 주소 (없으면 이동하지 않는다)
 */
const CATEGORIES = {
    premium: '프리미엄 펜',
    pen: '펜 · 펜슬',
    marker: '마카 · 컬러링',
    note: '노트 · 사무용품',
};

const PRODUCTS = [
    {
        category: 'premium',
        name: '153 리스펙트 리파인',
        price: 42000,
        main: true,
        colors: [
            { name: '블루바이올렛', chip: '#B4C6E7', image: 'img/pen-153_respect_refine-blue.png' },
            { name: '로즈골드', chip: '#F9C9A6', image: 'img/pen-153_respect_refine-RG.png' },
            { name: '실버그레이', chip: '#86959C', image: 'img/pen-153_respect_refine-SG.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/pen-respect_refine-sub.webp',
        subY: '80%',
        link: 'https://brand.naver.com/monami/products/9158951303',
    },
    {
        category: 'premium',
        name: '153 아이디 만년필',
        price: 45500,
        colors: [
            { name: '마룬', chip: '#9F343A', image: 'img/pen-153_id_fountain-MR.png' },
            { name: '리넨', chip: '#CAB5A2', image: 'img/pen-153_id_fountain-LN.png' },
            { name: '네이비', chip: '#303249', image: 'img/pen-153_id_fountain-NV.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/pen-153_id_fountain-sub.webp',
        link: 'https://brand.naver.com/monami/products/8356897270',
    },
    {
        category: 'premium',
        name: '153 네오 만년필 EF',
        price: 21000,
        colors: [
            { name: '젯블랙', chip: '#231816', image: 'img/pen-153_neo.png' },
            { name: '코랄핑크', chip: '#E2C0B5', image: 'img/pen-153_neo-CP.png' },
            { name: '클래식 베이지', chip: '#F7E9DE', image: 'img/pen-153_neo-CB.png' },
            { name: '앤티크 카키', chip: '#A7BEAC', image: 'img/pen-153_neo-AK.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/pen-153_neo-sub.webp',
        subY: '82%',
        link: 'https://brand.naver.com/monami/products/5581837454',
    },
    {
        category: 'premium',
        name: '153 아이디',
        price: 14000,
        colors: [
            { name: '스모키', chip: '#77787C', image: 'img/pen-153_id.png' },
            { name: '텐저린', chip: '#F1592A', image: 'img/pen-153_id-T.png' },
            { name: '오트밀', chip: '#CDBE9F', image: 'img/pen-153_id-A.png' },
            { name: '미드나잇', chip: '#003D7C', image: 'img/pen-153_id-MN.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/pen-153_id-sub.webp',
        subY: '26%',
        link: 'https://brand.naver.com/monami/products/5667924377',
    },
    {
        category: 'premium',
        name: '프러스펜 3000 프라임',
        price: 49000,
        colors: [
            { name: '실버', chip: '#C0C3C6', image: 'img/pen-prus_prime.png' },
            { name: '애쉬그레이', chip: '#5D5648', image: 'img/pen-prus_prime-AG.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/pen-prus_prime-sub.webp',
        link: 'https://brand.naver.com/monami/products/10124138879',
    },
    {
        category: 'premium',
        name: '153 골드',
        price: 49000,
        colors: [
            { name: '골드', chip: '#E3B820', image: 'img/pen-153_gold.png' },
            { name: '실버', chip: '#B3B4B8', image: 'img/pen-153_gold-S.png' },
            { name: '로즈골드', chip: '#F59694', image: 'img/pen-153_gold-RG.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/pen-153_gold-sub.webp',
        subY: '70%',
        link: 'https://brand.naver.com/monami/products/5762675791',
    },
];
