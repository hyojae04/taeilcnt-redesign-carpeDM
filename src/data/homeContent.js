import newsData from './news.json';
import societyData from './society.json';

import heroVideo from '../assets/video/main-hero-video.mp4';
import heroWebm from '../assets/video/main-hero-video.webm';
import heroPoster from '../assets/video/main-hero-poster.webp';
import logoWhite from '../assets/brand/logo-default-white.png';
import logoPrimary from '../assets/brand/logo-primary-transparent.png';

import projectBackdrop from '../assets/images/order/order-87-01.webp';

import esgImage from '../assets/images/esg/esg-main.webp';

const newsImageModules = import.meta.glob('../assets/images/news/*.*', { eager: true, import: 'default' });
const societyImageModules = import.meta.glob('../assets/images/society/*.*', { eager: true, import: 'default' });
const promoImageModules = { ...newsImageModules, ...societyImageModules };
const toAssetModuleKey = (assetPath = '') => assetPath.replace(/^src\/assets\/images\//, '../assets/images/');
const toDateValue = (date = '') => Number(date.replace(/\D/g, '')) || 0;
const reclassifySocietyCategory = (category = '') => {
  const cat = category.trim();
  if (!cat) return '사회공헌';
  if (cat.includes('봉사활동')) return '봉사활동';
  if (cat.includes('행사소식')) return '행사소식';
  if (
    cat.includes('기부') ||
    cat.includes('사랑의열매') ||
    cat.includes('사랑의 열매') ||
    cat.includes('유엔난민기구') ||
    cat.includes('아주대학교') ||
    cat.includes('기증')
  ) {
    return '기부';
  }
  return '사회공헌';
};

const mapPromoItem = (item, source) => {
  const category = source === 'society' ? reclassifySocietyCategory(item.category) : (item.category || '뉴스');
  const resolvedImages = (item.images || []).map((img) => {
    if (img.assetPath) {
      const key = toAssetModuleKey(img.assetPath);
      return {
        ...img,
        resolvedUrl: promoImageModules[key] || null,
      };
    }
    return img;
  });

  const mainAssetKey = toAssetModuleKey(item.mainAssetPath);
  const thumbAssetKey = mainAssetKey.replace(/\.webp$/i, '-thumb.webp');

  return {
    ...item,
    category,
    image: promoImageModules[mainAssetKey],
    thumbnail: promoImageModules[thumbAssetKey] || promoImageModules[mainAssetKey],
    images: resolvedImages,
    source,
  };
};

export const assets = {
  heroVideo,
  heroWebm,
  heroPoster,
  logoWhite,
  logoPrimary,
  projectBackdrop,
  esgImage,
};

export const partners = [
  { name: '삼성물산', logo: new URL('../assets/images/partners/partner-01.webp', import.meta.url).href, url: 'http://www.samsungcnt.com/index.do' },
  { name: '삼성엔지니어링', logo: new URL('../assets/images/partners/partner-02.webp', import.meta.url).href, url: 'http://www.samsungengineering.co.kr/kor/index' },
  { name: 'Halla', logo: new URL('../assets/images/partners/partner-03.webp', import.meta.url).href, url: 'http://www.halla.co.kr/' },
  { name: 'GS건설', logo: new URL('../assets/images/partners/partner-04.webp', import.meta.url).href, url: 'http://www.gsenc.com/' },
  { name: '현대엔지니어링', logo: new URL('../assets/images/partners/partner-05.webp', import.meta.url).href, url: 'https://www.hec.co.kr/main.asp' },
  { name: '현대건설', logo: new URL('../assets/images/partners/partner-06.webp', import.meta.url).href, url: 'http://www.hdec.kr/' },
  { name: '대우건설', logo: new URL('../assets/images/partners/partner-07.webp', import.meta.url).href, url: 'http://www.daewooenc.com/' },
  { name: 'CJ건설', logo: new URL('../assets/images/partners/partner-08.webp', import.meta.url).href, url: 'http://www.cjenc.co.kr/kr/Default.asp' },
  { name: '계룡건설', logo: new URL('../assets/images/partners/partner-09.webp', import.meta.url).href, url: 'https://www.kdc.co.kr' },
  { name: '동부건설', logo: new URL('../assets/images/partners/partner-10.webp', import.meta.url).href, url: 'https://dbcon.dongbu.co.kr' },
  { name: 'KT engcore', logo: new URL('../assets/images/partners/partner-11.webp', import.meta.url).href, url: 'https://www.ktengcore.com/' },
  { name: 'Supreme Construction', logo: new URL('../assets/images/partners/partner-12.webp', import.meta.url).href, url: 'http://www.supremecc.co.kr/' },
  { name: 'KCC건설', logo: new URL('../assets/images/partners/partner-13.webp', import.meta.url).href, url: 'https://www.kccworld.net' },
  { name: '다산', logo: new URL('../assets/images/partners/partner-14.webp', import.meta.url).href, url: 'http://www.hdasan.com' },
  { name: '한진중공업', logo: new URL('../assets/images/partners/partner-15.webp', import.meta.url).href, url: 'http://www.hanjinsc.com/' },
  { name: 'POSCO', logo: new URL('../assets/images/partners/partner-16.webp', import.meta.url).href, url: 'http://www.posco.co.kr' },
  { name: '두산건설', logo: new URL('../assets/images/partners/partner-17.webp', import.meta.url).href, url: 'http://www.doosanenc.com/kr/' },
  { name: 'SM우방', logo: new URL('../assets/images/partners/partner-18.webp', import.meta.url).href, url: 'http://wbjd.woobang.co.kr/' },
  { name: 'SK건설', logo: new URL('../assets/images/partners/partner-19.webp', import.meta.url).href, url: 'http://www.skec.co.kr/' },
  { name: '보성엔지니어링', logo: new URL('../assets/images/partners/partner-20.webp', import.meta.url).href, url: 'http://bseng2.doffgen.com/' },
  { name: '신세계건설', logo: new URL('../assets/images/partners/partner-21.webp', import.meta.url).href, url: 'https://www.shinsegae-enc.com' },
  { name: '한양', logo: new URL('../assets/images/partners/partner-22.webp', import.meta.url).href, url: 'http://www.hycorp.co.kr/' },
  { name: 'HDC', logo: new URL('../assets/images/partners/partner-23.webp', import.meta.url).href, url: 'https://hdc-dvp.com/' },
  { name: 'CJ대한통운', logo: new URL('../assets/images/partners/partner-24.webp', import.meta.url).href, url: 'http://bseng2.doffgen.com/' },
  { name: 'SK에코플랜트', logo: new URL('../assets/images/partners/partner-25.webp', import.meta.url).href, url: 'https://www.shinsegae-enc.com' },
];

export const featuredNews = [
  ...newsData.map((item) => mapPromoItem(item, 'news')),
  ...societyData.map((item) => mapPromoItem(item, 'society')),
]
  .filter((item) => item.image)
  .sort((a, b) => toDateValue(b.date) - toDateValue(a.date));
