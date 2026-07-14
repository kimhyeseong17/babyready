// 정적 사이트 생성: data/*.json → dist/  (의존성 0)
// 사용: node scripts/build.mjs   (BUILD_DATE=YYYY-MM-DD 로 기준일 고정 가능)
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  renderHome, renderChecklist, renderAllChecklist, renderGuide, renderCalculator,
  staticPages, renderStaticPage, renderSitemap, searchIndex, ROBOTS,
} from "./lib.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const today = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);

const readJson = async (name) => JSON.parse(await readFile(join(ROOT, "data", name), "utf8"));

const categories = (await readJson("categories.json")).sort((a, b) => (a.order || 0) - (b.order || 0));
const products = await readJson("products.json");
const longtails = await readJson("longtail.json");
const calculators = await readJson("calculators.json");

await rm(DIST, { recursive: true, force: true });
await mkdir(join(DIST, "list"), { recursive: true });
await mkdir(join(DIST, "guide"), { recursive: true });
await mkdir(join(DIST, "tools"), { recursive: true });

const paths = ["/"];

// 홈
await writeFile(join(DIST, "index.html"), renderHome(categories, calculators, longtails, today), "utf8");

// 카테고리 체크리스트
for (const cat of categories) {
  await writeFile(join(DIST, "list", `${cat.slug}.html`), renderChecklist(cat, products, categories), "utf8");
  paths.push(`/list/${cat.slug}.html`);
}

// 통합 체크리스트
await writeFile(join(DIST, "checklist.html"), renderAllChecklist(categories, products), "utf8");
paths.push("/checklist.html");

// 롱테일 가이드
for (const g of longtails) {
  await writeFile(join(DIST, "guide", `${g.slug}.html`), renderGuide(g, categories, products), "utf8");
  paths.push(`/guide/${g.slug}.html`);
}

// 계산기
for (const c of calculators) {
  await writeFile(join(DIST, "tools", `${c.slug}.html`), renderCalculator(c, categories), "utf8");
  paths.push(`/tools/${c.slug}.html`);
}

// 정적 페이지
for (const p of staticPages(today)) {
  await writeFile(join(DIST, p.path.replace(/^\//, "")), renderStaticPage(p), "utf8");
  paths.push(p.path);
}

// SEO 산출물
await writeFile(join(DIST, "sitemap.xml"), renderSitemap(paths, today), "utf8");
await writeFile(join(DIST, "robots.txt"), ROBOTS, "utf8");
await writeFile(join(DIST, "search-index.json"), JSON.stringify(searchIndex(categories, calculators, longtails)), "utf8");

const totalItems = categories.reduce((n, c) => n + c.items.length, 0);
console.log(`✅ 생성 완료 (기준일 ${today})`);
console.log(`   index.html 1개`);
console.log(`   list/*.html ${categories.length}개 (카테고리, 준비물 ${totalItems}개)`);
console.log(`   guide/*.html ${longtails.length}개 (상황별 가이드)`);
console.log(`   tools/*.html ${calculators.length}개 (계산기)`);
console.log(`   checklist.html + 정적 ${staticPages(today).length}개`);
console.log(`   sitemap.xml (${paths.length} URL), robots.txt, search-index.json`);
