/*
 * 제품 등록 시트
 * - CATEGORIES: product 섹션 탭. key는 제품의 category 값과 맞춘다.
 * - PRODUCTS: 탭별 슬라이드에 들어갈 제품. 배열 순서대로 슬라이드된다.
 *   colors[].chip  : 컬러 칩 색상
 *   colors[].image : 해당 색상의 펜 이미지 경로 (비워두면 칩 색상으로 임시 영역 표시)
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
        colors: [
            { name: '블루', chip: '#B4C6E7', image: 'img/153_respect_refine-blue.png' },
            { name: '피치', chip: '#F9C9A6', image: '' },
            { name: '그레이', chip: '#86959C', image: '' },
        ],
    },
    {
        category: 'premium',
        name: '샘플 제품 2',
        price: 0,
        colors: [
            { name: '블랙', chip: '#444444', image: '' },
        ],
    },
    {
        category: 'premium',
        name: '샘플 제품 3',
        price: 0,
        colors: [
            { name: '레드', chip: '#D7323E', image: '' },
        ],
    },
];
