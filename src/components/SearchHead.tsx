import { Head } from 'vite-react-ssg';
import { useLocation } from 'react-router-dom';
import { caseIds, cases, pages } from '@/content/search';
import { packaging, available } from '@/content/studioRoutes';
import { designExperience } from '@/content/identity';

const root = new URL(import.meta.env.BASE_URL, import.meta.env.BASE_URL === '/'
  ? 'https://taiyun.design' : 'https://ubechen.github.io').href;
const url = (path: string) => root + (path === '/' ? '' : path.slice(1) + '/');
const author = { '@id': root + '#jack-chen' };
const website = { '@id': root + '#website' };
const byline = 'Jack Chen 陳泰運';
const otherTitles: Record<string, string> = {
  '/campus-preview': '園區預覽',
  '/about-v1': '個人背景與興趣',
  '/index-v1': '作品集舊版',
  '/workshop/services/contact': '產品體驗諮詢聯絡',
};

function structuredData(path: string, title: string) {
  const { name, description, type = 'WebPage', image } = pages[path];
  const canonical = url(path);
  const article = type === 'Article';
  const parents = article ? ['/index-backup'] : path.startsWith('/workshop/') ? ['/workshop'] : [];
  const trail = ['/', ...parents, path].map((item, i) => ({
    '@type': 'ListItem', position: i + 1, name: item === '/' ? '首頁' : pages[item].name, item: url(item),
  }));
  const collection = { '@type': 'CollectionPage', '@id': url('/index-backup') + '#page', url: url('/index-backup') };
  let mainEntity;
  if (path === '/about') mainEntity = author;
  if (path === '/workshop/resources' && available(packaging)) {
    mainEntity = {
      '@type': 'LearningResource', name, author, inLanguage: 'zh-Hant',
      learningResourceType: '教學範例', isAccessibleForFree: true,
      encoding: { '@type': 'MediaObject', encodingFormat: 'application/pdf', contentUrl: root + 'workshop/' + packaging.file },
    };
  }
  if (path === '/index-backup') {
    mainEntity = {
      '@type': 'ItemList',
      itemListElement: caseIds.map((id, i) => ({
        '@type': 'ListItem', position: i + 1, name: cases[id].name, url: url('/project/' + id),
      })),
    };
  }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person', ...author, name: '陳泰運', alternateName: ['Jack Chen', 'Tai-Yun Chen'],
        url: url('/about'), image: root + 'portrait-jack.webp', description: designExperience,
        mainEntityOfPage: url('/about'),
        knowsAbout: ['B2B 產品規劃', '使用者研究', '軟硬體整合', 'AI 產品設計'],
        subjectOf: { '@type': 'WebPage', '@id': url('/resume') + '#page', url: url('/resume') },
        sameAs: ['https://www.linkedin.com/in/tai-yun-chen/', 'https://github.com/ubechen', 'https://medium.com/@taiyunchen'],
      },
      { '@type': 'WebSite', ...website, url: root, name: 'Jack’s Product Campus', author, inLanguage: 'zh-Hant' },
      {
        '@type': type, '@id': canonical + (article ? '#article' : '#page'),
        url: canonical, name: title, description, image: root + image, author, isPartOf: article ? collection : website,
        inLanguage: 'zh-Hant', mainEntity,
        ...(article && {
          headline: name, mainEntityOfPage: canonical,
          articleSection: '產品案例', about: { '@type': 'Thing', name },
        }),
        ...((path === '/' || path === '/resume' || path === '/studio') && { about: author }),
      },
      ...(path === '/' ? [] : [{ '@type': 'BreadcrumbList', itemListElement: trail }]),
    ],
  };
}

export default function SearchHead() {
  const path = useLocation().pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '') || '/';
  const page = pages[path];
  if (!page) return (
    <Head>
      <title>{(otherTitles[path] || '找不到頁面') + '｜' + byline}</title>
      <meta name="robots" content="noindex,follow" />
    </Head>
  );
  const title = page.name + (path === '/' ? '' : '｜' + byline);
  const image = root + page.image;
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={page.description} />
      <meta name="author" content={byline} />
      <link rel="canonical" href={url(path)} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <meta property="og:locale" content="zh_TW" />
      <meta property="og:site_name" content="Jack’s Product Campus" />
      <meta property="og:type" content={page.type === 'Article' ? 'article' : 'website'} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url(path)} />
      <meta property="og:image" content={image} />
      <meta property="og:image:type" content={image.endsWith('.jpg') ? 'image/jpeg' : 'image/webp'} />
      {image.endsWith('.jpg') && <meta property="og:image:width" content="1200" />}
      {image.endsWith('.jpg') && <meta property="og:image:height" content="630" />}
      <meta property="og:image:alt" content={page.name} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={page.name} />
      <script type="application/ld+json">{JSON.stringify(structuredData(path, title)).replace(/</g, '\\u003c')}</script>
    </Head>
  );
}
