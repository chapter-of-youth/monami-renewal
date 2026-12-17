/*
 * 제품 등록 시트
 * - CATEGORIES: product 섹션 탭. key는 제품의 category 값과 맞춘다.
 * - PRODUCTS: 탭별 제품. 배열 순서대로 썸네일이 놓인다.
 *   main   : true면 처음 화면에서 선택되어 있는 제품 (없으면 첫 번째 제품)
 *   colors[].chip  : 컬러 칩 색상
 *   colors[].image : 해당 색상의 펜 이미지 경로 (비워두면 칩 색상으로 임시 영역 표시)
 *   image          : 바디 컬러가 없는 제품의 이미지 경로. colors를 빼고 이것만 쓰면 Body Color 항목이 숨겨진다.
 *   inks[]         : 잉크 색상 (name: 이름, chip: 칩 색상). 잉크가 없는 제품은 빼면 항목이 숨겨진다.
 *   colorsMore, inksMore : 색상은 5개까지만 보이고, 6개 이상 적으면 뒤에 ···가 붙는다.
 *                    5개까지만 적고 true로 두어도 ···가 붙는다. (나머지 색상은 적지 않아도 된다)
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
            { name: '블루바이올렛', chip: '#B4C6E7', image: 'img/product/premium/prm-153_respect_refine-blue.png' },
            { name: '로즈골드', chip: '#F9C9A6', image: 'img/product/premium/prm-153_respect_refine-RG.png' },
            { name: '실버그레이', chip: '#86959C', image: 'img/product/premium/prm-153_respect_refine-SG.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/product/premium/prm-respect_refine-sub.webp',
        subY: '80%',
        link: 'https://brand.naver.com/monami/products/9158951303',
    },
    {
        category: 'premium',
        name: '153 아이디 만년필',
        price: 45500,
        colors: [
            { name: '마룬', chip: '#9F343A', image: 'img/product/premium/prm-153_id_fountain-MR.png' },
            { name: '리넨', chip: '#CAB5A2', image: 'img/product/premium/prm-153_id_fountain-LN.png' },
            { name: '네이비', chip: '#303249', image: 'img/product/premium/prm-153_id_fountain-NV.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/product/premium/prm-153_id_fountain-sub.webp',
        link: 'https://brand.naver.com/monami/products/8356897270',
    },
    {
        category: 'premium',
        name: '153 네오 만년필 EF',
        price: 21000,
        colors: [
            { name: '젯블랙', chip: '#231816', image: 'img/product/premium/prm-153_neo.png' },
            { name: '코랄핑크', chip: '#E2C0B5', image: 'img/product/premium/prm-153_neo-CP.png' },
            { name: '클래식 베이지', chip: '#F7E9DE', image: 'img/product/premium/prm-153_neo-CB.png' },
            { name: '앤티크 카키', chip: '#A7BEAC', image: 'img/product/premium/prm-153_neo-AK.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/product/premium/prm-153_neo-sub.webp',
        subY: '82%',
        link: 'https://brand.naver.com/monami/products/5581837454',
    },
    {
        category: 'premium',
        name: '153 아이디',
        price: 14000,
        colors: [
            { name: '스모키', chip: '#77787C', image: 'img/product/premium/prm-153_id.png' },
            { name: '텐저린', chip: '#F1592A', image: 'img/product/premium/prm-153_id-T.png' },
            { name: '오트밀', chip: '#CDBE9F', image: 'img/product/premium/prm-153_id-A.png' },
            { name: '미드나잇', chip: '#003D7C', image: 'img/product/premium/prm-153_id-MN.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/product/premium/prm-153_id-sub.webp',
        subY: '26%',
        link: 'https://brand.naver.com/monami/products/5667924377',
    },
    {
        category: 'premium',
        name: '프러스펜 3000 프라임',
        price: 49000,
        colors: [
            { name: '실버', chip: '#C0C3C6', image: 'img/product/premium/prm-prus_prime.png' },
            { name: '애쉬그레이', chip: '#5D5648', image: 'img/product/premium/prm-prus_prime-AG.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/product/premium/prm-prus_prime-sub.webp',
        link: 'https://brand.naver.com/monami/products/10124138879',
    },
    {
        category: 'premium',
        name: '153 골드',
        price: 49000,
        colors: [
            { name: '골드', chip: '#E3B820', image: 'img/product/premium/prm-153_gold.png' },
            { name: '실버', chip: '#B3B4B8', image: 'img/product/premium/prm-153_gold-S.png' },
            { name: '로즈골드', chip: '#F59694', image: 'img/product/premium/prm-153_gold-RG.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/product/premium/prm-153_gold-sub.webp',
        subY: '70%',
        link: 'https://brand.naver.com/monami/products/5762675791',
    },
    {
        category: 'premium',
        name: '153 블랙 & 화이트',
        price: 17500,
        colors: [
            { name: '블랙', chip: '#000', image: 'img/product/premium/prm-153_BnW-B.png' },
            { name: '화이트', chip: '#fff', image: 'img/product/premium/prm-153_BnW-W.png' },
        ],
        inks: [{ name: '블랙', chip: '#222222' }],
        sub: 'img/product/premium/prm-153_BnW-sub.webp',
        subY: '50%',
        link: 'https://brand.naver.com/monami/products/5770632738',
    },



    {
        category: 'pen',
        name: '그리픽스 팝 샤프',
        price: 2400,
        colors: [
            { name: '블루 아이리스', chip: '#95AAD7', image: 'img/product/pen/pen-gripix-BI.png' },
            { name: '소프트 베이지', chip: '#C9C1B4', image: 'img/product/pen/pen-gripix-SB.png' },
            { name: '실버 그레이', chip: '#84939A', image: 'img/product/pen/pen-gripix-SG.png' },
            { name: '오렌지 핑크', chip: '#F5897C', image: 'img/product/pen/pen-gripix-OP.png' },
            { name: '레몬 옐로우', chip: '#FEF568', image: 'img/product/pen/pen-gripix-LY.png' },
        ],
        sub: 'img/product/pen/pen-gripix-sub.webp',
        subY: '50%',
        link: 'https://brand.naver.com/monami/products/8131226870',
    },
    {
        category: 'pen',
        name: '사인펜 슈퍼 파스텔 12색',
        price: 2800,
        image: 'img/product/pen/pen-super_pastel.png',
        inks: [
            { name: '파스텔 회색', chip: '#CBC9CA' },
            { name: '파스텔 황토색', chip: '#DAC2B6' },
            { name: '파스텔 보라', chip: '#BFB9DD' },
            { name: '파스텔 파랑', chip: '#B6C4DF' },
            { name: '파스텔 하늘색', chip: '#A6DBFA' },
        ],
        inksMore: true,
        sub: 'img/product/pen/pen-super_pastel-sub.webp',
        subY: '50%',
        link: 'https://brand.naver.com/monami/products/6452935073',
    },
    {
        category: 'pen',
        name: '프러스펜 3000 피그먼트',
        price: 2520,
        image: 'img/product/pen/pen-prus_pigment.png',
        inks: [
            { name: 'Rain Grey', chip: '#D5D6D1' },
            { name: 'Cloud Grey', chip: '#BEBDBB' },
            { name: 'Storm Grey', chip: '#9E9E9E' },
            { name: 'Iron Grey', chip: '#838182' },
            { name: 'Steel Grey', chip: '#656567' },
        ],
        inksMore: true,
        sub: 'img/product/pen/pen-prus_pigment-sub.webp',
        subY: '50%',
        link: 'https://brand.naver.com/monami/products/5738249901',
    },
    {
        category: 'pen',
        name: 'FX ZETA C3',
        price: 2400,
        colors: [
            { name: '베이비 핑크', chip: '#E5B7C1', image: 'img/product/pen/pen-fx_zeta-BP.png' },
            { name: '레몬 옐로우', chip: '#EFE785', image: 'img/product/pen/pen-fx_zeta-LY.png' },
            { name: '스카이 블루', chip: '#B5CBE3', image: 'img/product/pen/pen-fx_zeta-SB.png' },
            { name: '카키 브라운', chip: '#503B1C', image: 'img/product/pen/pen-fx_zeta-KB.png' },
            { name: '딥 그린', chip: '#016259', image: 'img/product/pen/pen-fx_zeta-DG.png' },
        ],
        inks: [
            { name: 'Black', chip: '#1D1D1B' },
            { name: 'Red', chip: '#C60C31' },
            { name: 'Blue', chip: '#0038A5' },
        ],
        sub: 'img/product/pen/pen-fx_zeta-sub.webp',
        subY: '50%',
        link: 'https://brand.naver.com/monami/products/6117401276',
    },
    {
        category: 'pen',
        name: '제니스 7',
        price: 3500,
        colors: [
            { name: 'SUNSET RED', chip: '#BF5A62', image: 'img/product/pen/pen-zenith-SR.png' },
            { name: 'MOSS GREEN', chip: '#42797C', image: 'img/product/pen/pen-zenith-MG.png' },
            { name: 'MIST BLUE', chip: '#1676A9', image: 'img/product/pen/pen-zenith-MB.png' },
            { name: 'HONEY YELLOW', chip: '#F4EDBF', image: 'img/product/pen/pen-zenith-HY.png' },
            { name: 'FLORA PURPLE', chip: '#B8B8DE', image: 'img/product/pen/pen-zenith-FP.png' },
        ],
        inks: [
            { name: 'Black', chip: '#000' },
        ],
        sub: 'img/product/pen/pen-zenith-sub.webp',
        subY: '50%',
        link: 'https://brand.naver.com/monami/products/5931265245',
    },
    {
        category: 'pen',
        name: '클리키 샤프',
        price: 1400,
        colors: [
            { name: 'BUTTER', chip: '#F3C476', image: 'img/product/pen/pen-clicky-B.png' },
            { name: 'SUGAR', chip: '#fff', image: 'img/product/pen/pen-clicky-S.png' },
            { name: 'SODA', chip: '#B6BBD1', image: 'img/product/pen/pen-clicky-SD.png' },
            { name: 'HERB', chip: '#679C88', image: 'img/product/pen/pen-clicky-H.png' },
            { name: 'CHERRY', chip: '#DA7271', image: 'img/product/pen/pen-clicky-C.png' },
        ],
        sub: 'img/product/pen/pen-clicky-sub.webp',
        subY: '10%',
        link: 'https://brand.naver.com/monami/products/6043560515',
    },



    {
        category: 'marker',
        name: '컬러 트윈 브러쉬',
        price: 1650,
        image: 'img/product/marker/marker-color_twin.png',
        inks: [
            { name: '핑크', chip: '#DD588D' },
            { name: '옐로우', chip: '#F4CF2F' },
            { name: '페일오렌지', chip: '#F8D9AA' },
            { name: '베이비핑크', chip: '#EDB6C0' },
            { name: '오렌지', chip: '#E17328' },
        ],
        inksMore: true,
        sub: 'img/product/marker/marker-color_twin-sub.webp',
        subY: '50%',
        link: 'https://brand.naver.com/monami/products/5557151753',
    },
    {
        category: 'marker',
        name: '붓펜 12색 세트',
        price: 16800,
        image: 'img/product/marker/marker-brush_pen.png',
        inks: [
            { name: 'DEEP OLIVE', chip: '#4D8043' },
            { name: 'DEEP YELLOW', chip: '#FFE742' },
            { name: 'VERMILION', chip: '#EE4725' },
            { name: 'SUNSET NUDE', chip: '#FFD5A3' },
            { name: 'NEUTRAL GREY', chip: '#6F696B' },
        ],
        inksMore: true,
        sub: 'img/product/marker/marker-brush_pen-sub.webp',
        subY: '50%',
        link: 'https://brand.naver.com/monami/products/5506470570',
    },
    {
        category: 'marker',
        name: '데코마카 460',
        price: 8400,
        image: 'img/product/marker/marker-decor_marker.png',
        inks: [
            { name: 'Yellow', chip: '#FFD101' },
            { name: 'Golden Yellow', chip: '#EFAB00' },
            { name: 'Orange', chip: '#FF7900' },
            { name: 'Red', chip: '#C60C31' },
            { name: 'Coral', chip: '#FA6480' },
        ],
        inksMore: true,
        link: 'https://brand.naver.com/monami/products/5811962995',
    },



    {
        category: 'note',
        name: '빨리 마르는 물풀',
        price: 300,
        image: 'img/product/note/note-liquid_glue.png',
        sub: 'img/product/note/note-liquid_glue-sub.webp',
        subY: '50%',
        link: 'https://brand.naver.com/monami/products/5747127589',
    },
];
