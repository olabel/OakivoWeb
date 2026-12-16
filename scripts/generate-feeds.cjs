const fs = require('fs');
const path = require('path');
const vm = require('vm');
const esbuild = require('esbuild');

const rootDir = path.join(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const siteUrl = 'https://www.oakivo.com';

function loadTsExports(relativePath) {
  const fullPath = path.join(rootDir, relativePath);
  const compiled = esbuild.buildSync({
    entryPoints: [fullPath],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
    loader: { '.ts': 'ts' }
  });
  const code = compiled.outputFiles[0].text;
  const moduleObj = { exports: {} };
  const sandbox = {
    module: moduleObj,
    exports: moduleObj.exports,
    require,
    console
  };
  vm.runInNewContext(code, sandbox, { filename: fullPath });
  return sandbox.module.exports;
}

const { insightsData = [] } = loadTsExports('content/insights.ts');
const { caseStudiesData = [] } = loadTsExports('content/caseStudies.ts');

const escapeCdata = (str = '') => String(str).replace(/]]>/g, ']]&gt;');
const resolveImageUrl = (img) => {
  const src = img || '/og-image.png';
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  return `${siteUrl}${src.startsWith('/') ? '' : '/'}${src}`;
};
const getImageMimeType = (url) => {
  const lower = url.toLowerCase();
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.webp')) return 'image/webp';
  return 'image/jpeg';
};

// Normalize Insights into unified feed entries
const insightFeedItems = insightsData
  .filter((post) => post && post.id && post.title)
  .map((post) => ({
    kind: 'insight',
    id: post.id,
    url: `${siteUrl}/insights/${post.id}`,
    title: post.title.trim(),
    excerpt: (post.excerpt || '').trim(),
    content: (post.content || post.excerpt || '').trim(),
    author: (post.author || 'Oakivo Research Group').trim(),
    date: post.date || '2026-10-01',
    categories: [post.category || 'Engineering Insights'].filter(Boolean),
    coverImage: resolveImageUrl(post.coverImage)
  }));

// Normalize Case Studies into unified feed entries
const caseStudyFeedItems = caseStudiesData
  .filter((cs) => cs && cs.id && cs.title)
  .map((cs) => {
    const metricsSummary = Array.isArray(cs.results)
      ? cs.results.map((r) => `${r.metric} (${r.label})`).join(' · ')
      : '';
    const summary = `${cs.challenge} Key results: ${metricsSummary}.`;
    const richBody = [
      `Client: ${cs.client} (${cs.location}) | Sector: ${cs.industry}`,
      `Challenge: ${cs.challenge}`,
      `Architecture & Solution: ${cs.solution}`,
      metricsSummary ? `Verified Outcomes: ${metricsSummary}` : '',
      cs.testimonial?.quote
        ? `Client Endorsement: "${cs.testimonial.quote}" — ${cs.testimonial.author}, ${cs.testimonial.role}`
        : ''
    ]
      .filter(Boolean)
      .join('\n\n');

    return {
      kind: 'case-study',
      id: cs.id,
      url: `${siteUrl}/case-studies/${cs.id}`,
      title: `Case Study — ${cs.client}: ${cs.title}`,
      excerpt: summary,
      content: richBody,
      author: 'Oakivo Applied Systems Practice',
      date: cs.date || '2026-10-01',
      categories: ['Case Study', cs.industry, cs.location].filter(Boolean),
      coverImage: resolveImageUrl(cs.coverImage)
    };
  });

// Combine and sort newest-first
const allFeedItems = [...insightFeedItems, ...caseStudyFeedItems].sort((a, b) => {
  const timeA = Date.parse(a.date) || 0;
  const timeB = Date.parse(b.date) || 0;
  return timeB - timeA;
});

console.log(
  `Indexed ${insightFeedItems.length} insight articles and ${caseStudyFeedItems.length} case studies (${allFeedItems.length} total feed items).`
);

// 1. Build RSS 2.0 XML
const buildRssXml = (selfFileName) => {
  const rssItemsXml = allFeedItems
    .map((item) => {
      let pubDateStr;
      try {
        pubDateStr = new Date(item.date).toUTCString();
      } catch {
        pubDateStr = new Date().toUTCString();
      }
      const mimeType = getImageMimeType(item.coverImage);
      const categoryXml = item.categories
        .map((cat) => `<category><![CDATA[${escapeCdata(cat)}]]></category>`)
        .join('\n      ');

      return `
    <item>
      <title><![CDATA[${escapeCdata(item.title)}]]></title>
      <link>${item.url}</link>
      <guid isPermaLink="true">${item.url}</guid>
      <pubDate>${pubDateStr}</pubDate>
      <author>hello@oakivo.com (${escapeCdata(item.author)})</author>
      <dc:creator><![CDATA[${escapeCdata(item.author)}]]></dc:creator>
      <description><![CDATA[${escapeCdata(item.excerpt)}]]></description>
      <content:encoded><![CDATA[${escapeCdata(item.content)}]]></content:encoded>
      ${categoryXml}
      <enclosure url="${item.coverImage.replace(/&/g, '&amp;')}" type="${mimeType}" length="0" />
    </item>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" 
  xmlns:atom="http://www.w3.org/2005/Atom"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Oakivo Insights &amp; Case Studies | Quote-to-Billing Automation &amp; Canadian Data Privacy</title>
    <link>${siteUrl}/insights</link>
    <description>Practical briefings and Canadian case studies on automating quote drafting, purchase orders, and vendor invoices across QuickBooks, Xero, Odoo, and Jobber—with 1-click human approval and Law 25 / PIPEDA compliance.</description>
    <language>en-ca</language>
    <copyright>Copyright ${new Date().getFullYear()} Oakivo Solutions Inc. All rights reserved.</copyright>
    <managingEditor>hello@oakivo.com (Oakivo Editorial Team)</managingEditor>
    <webMaster>hello@oakivo.com (Oakivo Webmaster)</webMaster>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${siteUrl}/${selfFileName}" rel="self" type="application/rss+xml" />${rssItemsXml}
  </channel>
</rss>`;
};

fs.writeFileSync(path.join(publicDir, 'rss.xml'), buildRssXml('rss.xml').trim(), 'utf8');
fs.writeFileSync(path.join(publicDir, 'feed.xml'), buildRssXml('feed.xml').trim(), 'utf8');

// 2. Build JSON Feed 1.1
const jsonFeed = {
  version: 'https://jsonfeed.org/version/1.1',
  title: 'Oakivo Insights & Case Studies | Quote-to-Billing Automation & Canadian Data Privacy',
  home_page_url: `${siteUrl}/insights`,
  feed_url: `${siteUrl}/feed.json`,
  description: 'Practical briefings and Canadian case studies on automating quote drafting, purchase orders, and vendor invoices across QuickBooks, Xero, Odoo, and Jobber—with 1-click human approval and Law 25 / PIPEDA compliance.',
  language: 'en-CA',
  authors: [{ name: 'Oakivo Editorial Team', url: `${siteUrl}/about` }],
  items: allFeedItems.map((item) => {
    let isoDate;
    try {
      isoDate = new Date(item.date).toISOString();
    } catch {
      isoDate = new Date().toISOString();
    }
    return {
      id: item.url,
      url: item.url,
      title: item.title,
      summary: item.excerpt,
      content_text: item.content,
      image: item.coverImage,
      date_published: isoDate,
      authors: [{ name: item.author }],
      tags: item.categories
    };
  })
};

fs.writeFileSync(path.join(publicDir, 'feed.json'), JSON.stringify(jsonFeed, null, 2), 'utf8');
console.log('Successfully written public/rss.xml, public/feed.xml, and public/feed.json');

// 3. Generate Comprehensive Sitemap XML (Canonical, Indexable URLs Only)
const coreRoutes = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/services', priority: '0.9', changefreq: 'daily' },
  { path: '/case-studies', priority: '0.9', changefreq: 'weekly' },
  { path: '/compliance-matrix', priority: '0.95', changefreq: 'daily' },
  { path: '/compliance-grader', priority: '0.95', changefreq: 'daily' },
  { path: '/booking', priority: '0.9', changefreq: 'weekly' },
  { path: '/contact', priority: '0.85', changefreq: 'monthly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/methodology', priority: '0.8', changefreq: 'monthly' },
  { path: '/verticals', priority: '0.8', changefreq: 'monthly' },
  { path: '/careers', priority: '0.7', changefreq: 'monthly' },
  { path: '/privacy', priority: '0.5', changefreq: 'monthly' },
  { path: '/risk-calculator', priority: '0.85', changefreq: 'weekly' },
  { path: '/brand-identity', priority: '0.7', changefreq: 'monthly' },
  { path: '/client-portal', priority: '0.7', changefreq: 'monthly' },
  { path: '/insights', priority: '0.9', changefreq: 'daily' }
];

const solutions = [
  'cloud-security',
  'devsecops-automation',
  'continuous-compliance',
  'zero-trust-architecture',
  'enterprise-erp-hardening',
  'invoice-automation',
  'order-inventory-sync',
  'dispatch-route-logging',
  'custom-report-automation',
  'creative-web-design'
];
solutions.forEach((slug) => {
  coreRoutes.push({ path: `/solutions/${slug}`, priority: '0.85', changefreq: 'weekly' });
});

const locations = [
  'new-brunswick',
  'nova-scotia',
  'prince-edward-island',
  'newfoundland-labrador',
  'quebec',
  'alberta',
  'ontario',
  'british-columbia',
  'moncton',
  'dieppe',
  'fredericton',
  'saint-john',
  'miramichi',
  'halifax',
  'dartmouth',
  'sydney',
  'charlottetown',
  'summerside',
  'st-johns',
  'corner-brook',
  'montreal',
  'quebec-city',
  'toronto',
  'ottawa',
  'waterloo',
  'calgary',
  'edmonton',
  'vancouver'
];
locations.forEach((slug) => {
  coreRoutes.push({ path: `/locations/${slug}`, priority: '0.85', changefreq: 'weekly' });
});

const frameworks = ['bill-c26', 'pipeda', 'law-25', 'soc2', 'iso27001', 'hipaa', 'pci-dss', 'gdpr', 'fedramp', 'cjis'];
const providers = ['aws', 'azure', 'gcp', 'kubernetes'];

frameworks.forEach((fw) => {
  coreRoutes.push({ path: `/compliance/${fw}`, priority: '0.9', changefreq: 'weekly' });
  providers.forEach((prov) => {
    coreRoutes.push({ path: `/compliance/${fw}-on-${prov}`, priority: '0.85', changefreq: 'weekly' });
  });
});

coreRoutes.push({ path: '/compliance/bill-c26-critical-cyber-systems', priority: '0.9', changefreq: 'weekly' });
coreRoutes.push({ path: '/compliance/pipeda-canadian-data-sovereignty', priority: '0.9', changefreq: 'weekly' });
coreRoutes.push({ path: '/compliance/soc2-audit-readiness-canada', priority: '0.9', changefreq: 'weekly' });
coreRoutes.push({ path: '/compliance/loi-25', priority: '0.9', changefreq: 'weekly' });
coreRoutes.push({ path: '/compliance/quebec-law-25', priority: '0.9', changefreq: 'weekly' });
coreRoutes.push({ path: '/compliance/loi-25-quebec-hebergement-souverain', priority: '0.9', changefreq: 'weekly' });

const today = new Date().toISOString().split('T')[0];

let sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

coreRoutes.forEach((r) => {
  sitemapXml += `
  <url>
    <loc>${siteUrl}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
});

insightFeedItems.forEach((post) => {
  sitemapXml += `
  <url>
    <loc>${post.url}</loc>
    <lastmod>${post.date || today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`;
});

caseStudyFeedItems.forEach((cs) => {
  sitemapXml += `
  <url>
    <loc>${cs.url}</loc>
    <lastmod>${cs.date || today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`;
});

sitemapXml += `
</urlset>`;

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml.trim(), 'utf8');
console.log('Successfully written public/sitemap.xml');
