import { copyFile, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';

const sourceDirectory = resolve('services ads');
const outputDirectory = resolve('public/assets/service-ads');
const manifestPath = resolve('public/service-ad-assets.json');
const sitemapPath = resolve('public/sitemap.xml');

const mediaExtensions = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.mp4', '.webm']);
const mimeTypes = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm'
};

function slugify(value) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function titleFromFilename(filename) {
  const stem = filename.replace(extname(filename), '');
  const words = stem
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ');

  const acronyms = {
    AIAAS: 'AIaaS',
    AI: 'AI',
    API: 'API',
    AIST: 'AIST',
    CICD: 'CI/CD',
    CRM: 'CRM',
    CRO: 'CRO',
    DAST: 'DAST',
    DKIM: 'DKIM',
    DMARC: 'DMARC',
    DNS: 'DNS',
    GTM: 'GTM',
    JSON: 'JSON',
    JOBHUNTER: 'JobHunter',
    LLM: 'LLM',
    MINIMI: 'Minimi',
    MINROK: 'Minrok',
    MVP: 'MVP',
    OSINT: 'OSINT',
    PDF: 'PDF',
    PII: 'PII',
    RAG: 'RAG',
    SAAS: 'SaaS',
    SAST: 'SAST',
    SCA: 'SCA',
    SEO: 'SEO',
    SPF: 'SPF',
    SQL: 'SQL',
    VPS: 'VPS',
    WISEWORDS: 'WiseWords',
    WISDOM: 'Wisdom'
  };

  return words
    .map(word => {
      const upper = word.toUpperCase();
      if (acronyms[upper]) {
        return acronyms[upper];
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

function targetUrlForFilename(filename) {
  const name = filename.toLowerCase();
  const serviceMappings = [
    ['ai-calling', '/software/services/calling-agent-automation'],
    ['ai-security-testing', '/software/services/aist-automation'],
    ['api-backend', '/software/services/api-backend-engineering'],
    ['backend', '/software/services/api-backend-engineering'],
    ['cicd', '/software/services/cicd-setup'],
    ['modern-tech-stacks', '/software/services/teaching-new-tech'],
    ['teaching', '/software/services/teaching-new-tech'],
    ['code-fortress', '/software/services/security-audits-pentesting'],
    ['cybersecurity', '/software/services/cybersecurity-training'],
    ['dast', '/software/services/dast-automation'],
    ['dns', '/software/services/domain-dns-management'],
    ['email-deliverability', '/software/services/business-email-hosting'],
    ['high-concurrency', '/software/services/api-backend-engineering'],
    ['ios-android', '/software/services/mobile-app-development'],
    ['mobile-app', '/software/services/mobile-app-development'],
    ['mobile-cross-platform', '/software/services/mobile-app-development'],
    ['jobhunter', '/software/services/hiring-services'],
    ['hiring-custom-interviews', '/software/services/hiring-services'],
    ['native-llm', '/software/services/custom-ai-integrations'],
    ['osint', '/software/services/osint-api-automation'],
    ['rag-fine-tuning', '/software/services/custom-rag-fine-tuning-chatbots'],
    ['sast', '/software/services/sast-automation'],
    ['system-admin', '/software/services/system-admin-automation'],
    ['infrastructure-as-code', '/software/services/system-admin-automation'],
    ['sysadmin', '/software/services/system-admin-automation'],
    ['vps-dedicated', '/software/services/vps-dedicated-servers'],
    ['cloud-hosting', '/software/services/cloud-hosting-deployment'],
    ['zero-downtime', '/software/services/cloud-hosting-deployment'],
    ['business-email', '/software/services/business-email-hosting'],
    ['domain-dns', '/software/services/domain-dns-management'],
    ['fullstack-saas', '/software/services/fullstack-saas-development'],
    ['aiaas', '/software/services/ai-as-a-service'],
    ['custom-llm', '/software/services/custom-ai-integrations'],
    ['chatbot-context', '/software/services/custom-ai-integrations'],
    ['architecture', '/software/services/architecture-reviews'],
    ['technical-due-diligence', '/software/services/technical-due-diligence'],
    ['product-strategy', '/software/services/product-strategy'],
    ['ethical-hacking', '/software/services/ethical-hacking-workshops'],
    ['penetration-testing', '/software/services/security-audits-pentesting'],
    ['performance-marketing', '/software/services/performance-marketing-ads']
  ];

  for (const [keyword, targetUrl] of serviceMappings) {
    if (name.includes(keyword)) {
      return targetUrl;
    }
  }

  if (name.includes('minimi') || name.includes('minrok') || name.includes('mumble') ||
      name.includes('project-woof') || name.includes('wisdom') || name.includes('wisewords') ||
      name.includes('unified-payment') || name.includes('payment')) {
    return '/software/products';
  }

  return '/software/services';
}

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });

const sourceFiles = (await readdir(sourceDirectory, { withFileTypes: true }))
  .filter(entry => entry.isFile() && mediaExtensions.has(extname(entry.name).toLowerCase()))
  .map(entry => entry.name)
  .sort((a, b) => a.localeCompare(b));

const manifest = [];

for (const filename of sourceFiles) {
  const extension = extname(filename).toLowerCase();
  const sourcePath = join(sourceDirectory, filename);
  const outputPath = join(outputDirectory, filename);
  await copyFile(sourcePath, outputPath);

  const slug = slugify(filename.replace(extname(filename), ''));
  manifest.push({
    slug,
    title: titleFromFilename(filename),
    filename,
    url: `/assets/service-ads/${encodeURIComponent(filename)}`,
    type: extension === '.mp4' || extension === '.webm' ? 'video' : 'image',
    mimeType: mimeTypes[extension],
    targetUrl: targetUrlForFilename(filename)
  });
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

let sitemap = await readFile(sitemapPath, 'utf8');
sitemap = sitemap.replace(
  /\s*<url><loc>https:\/\/blindmonk\.in\/ads\/[^<]+<\/loc><\/url>\n?/g,
  '\n'
);
for (const asset of manifest) {
  const route = `https://blindmonk.in/ads/${asset.slug}`;
  if (!sitemap.includes(`<loc>${route}</loc>`)) {
    sitemap = sitemap.replace(
      '</urlset>',
      `  <url><loc>${route}</loc></url>\n</urlset>`
    );
  }
}
await writeFile(sitemapPath, sitemap, 'utf8');

console.log(`Generated ${manifest.length} service ad assets.`);
