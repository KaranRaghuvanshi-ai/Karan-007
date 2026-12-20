import fs from 'node:fs';
import path from 'node:path';
import { DEFAULT_SITE_URL } from '../src/config/site';
import { validateCatalog } from '../src/lib/content';
import { generateSitemapXml } from '../src/lib/routing';

const rootDir = process.cwd();
const postsPath = path.join(rootDir, 'src', 'data', 'posts.json');
const authorsPath = path.join(rootDir, 'src', 'data', 'authors.json');
const outPath = path.join(rootDir, 'public', 'sitemap.xml');

const rawPosts = JSON.parse(fs.readFileSync(postsPath, 'utf8')) as unknown;
const rawAuthors = JSON.parse(fs.readFileSync(authorsPath, 'utf8')) as unknown;

const catalog = validateCatalog(rawPosts, rawAuthors);

if (catalog.issues.length > 0) {
  console.warn(`Formulary catalog validation found ${catalog.issues.length} issue(s):`);
  for (const issue of catalog.issues) {
    console.warn(`- [${issue.entity}:${issue.identifier}] ${issue.message}`);
  }
}

const baseUrl = process.env.SITE_URL || process.env.APP_URL || DEFAULT_SITE_URL;
const xml = generateSitemapXml(catalog.publishedArticles, baseUrl);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, xml, 'utf8');

console.log(
  `Generated public/sitemap.xml (${catalog.publishedArticles.length} published article(s)).`
);
