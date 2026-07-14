// 공유 유틸: 템플릿 · CSS · 렌더러 · 계산기 (의존성 0)
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const SITE = JSON.parse(readFileSync(join(ROOT, "data", "site.json"), "utf8"));

export function escapeHtml(s = "") {
  return String(s)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
export function slug(s = "") {
  return String(s).trim().replace(/[^0-9A-Za-z가-힣]+/g, "-").replace(/^-+|-+$/g, "") || "etc";
}
function stripTags(s = "") { return String(s).replace(/<[^>]*>/g, ""); }

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='15' fill='%23f76c8e'/%3E%3Ctext x='32' y='46' font-size='34' text-anchor='middle'%3E%F0%9F%8D%BC%3C/text%3E%3C/svg%3E";

// ---------- CSS ----------
const CSS = `
:root{--bg:#fff;--fg:#1f2430;--mut:#71788a;--line:#eceef3;--soft:#f7f8fc;--brand:#f76c8e;--brand-d:#e8557b;--brand-soft:#ffe9ef;--ok:#2bb673;--warn:#e0563b;--card:#fff;--shadow:0 1px 2px rgba(20,24,40,.04),0 4px 16px rgba(20,24,40,.05);--radius:14px}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Malgun Gothic','Apple SD Gothic Neo',sans-serif;color:var(--fg);background:var(--bg);line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:var(--brand-d);text-decoration:none}a:hover{text-decoration:underline}
.wrap{max-width:940px;margin:0 auto;padding:0 20px}
header.top{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.9);backdrop-filter:saturate(180%) blur(10px);border-bottom:1px solid var(--line)}
header.top .bar{display:flex;align-items:center;justify-content:space-between;height:58px}
.logo{font-size:21px;font-weight:800;letter-spacing:-.02em;color:var(--fg);display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.logo b{color:var(--brand-d)}
nav.gnb{display:flex;gap:2px;align-items:center}
nav.gnb a{color:var(--mut);font-size:14px;font-weight:600;padding:7px 10px;border-radius:9px}
nav.gnb a:hover{color:var(--fg);background:var(--soft);text-decoration:none}
.hero{background:linear-gradient(180deg,var(--brand-soft),transparent);border-bottom:1px solid var(--line);padding:44px 0 30px}
.hero h1{font-size:31px;line-height:1.25;letter-spacing:-.03em;margin:0 0 10px;font-weight:800}
.hero .sub{font-size:16px;color:var(--mut);margin:0 0 20px}
.search{display:flex;gap:8px;max-width:600px}
.search input{flex:1;font-size:16px;padding:14px 17px;border:1.5px solid var(--line);border-radius:12px;background:var(--card);box-shadow:var(--shadow);outline:none}
.search input:focus{border-color:var(--brand)}
.search .sbtn{background:var(--brand);color:#fff;border:none;border-radius:12px;padding:0 20px;font-size:15px;font-weight:700;cursor:pointer}
.search .sbtn:hover{background:var(--brand-d)}
.statrow{display:flex;flex-wrap:wrap;gap:24px;margin-top:20px}
.stat{display:flex;flex-direction:column;color:var(--mut);font-size:13px}
.stat b{color:var(--fg);font-size:19px;font-weight:800}
.sec{font-size:19px;font-weight:800;margin:34px 0 4px;letter-spacing:-.02em}
.sec .sub{display:block;font-size:13.5px;font-weight:500;color:var(--mut);margin-top:4px}
.catcards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:16px 0}
.catcard{display:block;border:1px solid var(--line);border-radius:14px;background:var(--card);box-shadow:var(--shadow);padding:16px 15px;transition:transform .12s,box-shadow .12s,border-color .12s}
.catcard:hover{border-color:var(--brand);transform:translateY(-2px);box-shadow:0 8px 24px rgba(247,108,142,.12);text-decoration:none}
.catcard .ic{font-size:24px}
.catcard h3{margin:8px 0 3px;font-size:15px;color:var(--fg)}
.catcard p{margin:0;font-size:12px;color:var(--mut);line-height:1.5}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}
.tool{display:block;border:1px solid var(--line);border-radius:14px;background:var(--card);box-shadow:var(--shadow);padding:17px 18px;transition:transform .12s,box-shadow .12s,border-color .12s}
.tool:hover{border-color:var(--brand);transform:translateY(-2px);text-decoration:none}
.tool h3{margin:0 0 5px;font-size:16px;color:var(--fg)}
.tool p{margin:0;font-size:13px;color:var(--mut);line-height:1.5}
.chiprow{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}
.chip{font-size:13.5px;background:var(--card);color:#8a4a5e;border:1px solid var(--line);border-radius:999px;padding:7px 13px;font-weight:600}
.chip:hover{border-color:var(--brand);text-decoration:none;background:var(--brand-soft)}
.crumb{color:var(--mut);font-size:13px;margin:18px 0 4px}
.crumb a{color:var(--mut)}
.ptitle{font-size:26px;line-height:1.3;letter-spacing:-.02em;margin:6px 0 8px;font-weight:800}
.lead{font-size:15px;color:#4b5261;margin:8px 0 4px}
.notice{background:#fff6ea;border:1px solid #f4e3c0;border-radius:10px;padding:11px 14px;font-size:12.5px;color:#8a6a24;margin:16px 0}
.items{display:grid;gap:12px;margin:14px 0}
.item{border:1px solid var(--line);border-radius:var(--radius);padding:15px 17px;background:var(--card);box-shadow:var(--shadow)}
.item-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.item-h h3{margin:0;font-size:16px;font-weight:700;color:var(--fg)}
.badge{font-size:11px;font-weight:800;border-radius:6px;padding:2px 8px}
.badge.ess{background:var(--brand-soft);color:var(--brand-d)}
.badge.opt{background:var(--soft);color:var(--mut)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.tag{font-size:12px;background:var(--soft);color:#5a6270;border-radius:999px;padding:3px 10px;font-weight:600}
.tag.money{background:#eafaf1;color:#0e7a53}
.idesc{color:#4b5261;font-size:14px;margin:6px 0 12px}
.cbtn{display:inline-flex;align-items:center;gap:6px;background:var(--brand);color:#fff;border-radius:10px;padding:10px 16px;font-weight:700;font-size:14px}
.cbtn:hover{background:var(--brand-d);text-decoration:none}
.tips{border:1px solid var(--line);border-radius:var(--radius);background:var(--soft);padding:14px 18px;margin:16px 0}
.tips b{font-size:14px}
.tips ul{margin:8px 0 0;padding-left:18px}
.tips li{font-size:13.5px;color:#4b5261;margin:4px 0}
.calc{border:1px solid var(--line);border-radius:var(--radius);background:var(--card);box-shadow:var(--shadow);padding:20px 20px;margin:16px 0}
.calc label{display:block;font-size:13px;font-weight:700;color:var(--mut);margin:12px 0 5px}
.calc input,.calc select{width:100%;font-size:16px;padding:12px 14px;border:1.5px solid var(--line);border-radius:10px;background:var(--card);color:var(--fg);outline:none}
.calc input:focus,.calc select:focus{border-color:var(--brand)}
.calc .cbtn2{margin-top:16px;width:100%;background:var(--brand);color:#fff;border:none;border-radius:10px;padding:14px;font-size:15px;font-weight:800;cursor:pointer}
.calc .cbtn2:hover{background:var(--brand-d)}
.calc .out{margin-top:16px;padding:16px;border-radius:10px;background:var(--brand-soft);font-size:15px;line-height:1.7;display:none}
.calc .out.show{display:block}
.calc .out b{color:var(--brand-d)}
.calc table{width:100%;border-collapse:collapse;font-size:14px;margin-top:6px}
.calc table th,.calc table td{text-align:left;padding:9px 8px;border-bottom:1px solid rgba(0,0,0,.08)}
.calc table th{color:var(--mut);font-weight:600}
.prose{font-size:14.5px;color:#3f4552;line-height:1.75}
.prose h2{font-size:18px;margin:26px 0 8px}
.prose p{margin:10px 0}
.morelinks{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}
.faq details{border:1px solid var(--line);border-radius:12px;background:var(--card);padding:0 16px;margin:10px 0;box-shadow:var(--shadow)}
.faq summary{cursor:pointer;font-weight:700;padding:15px 0;font-size:15px;list-style:none}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";float:right;color:var(--mut);font-weight:800;font-size:18px}
.faq details[open] summary::after{content:"−"}
.faq p{margin:0 0 15px;font-size:14px;color:#4b5261;line-height:1.6}
.adslot{margin:20px 0;text-align:center;min-height:1px}
footer{border-top:1px solid var(--line);margin-top:40px;padding:26px 0 44px;color:var(--mut);font-size:12.5px;background:var(--soft)}
footer a{color:var(--mut)}footer .fbrand{font-weight:800;color:var(--fg);font-size:15px}
.disc{margin-top:10px;color:var(--mut)}
h1,h2,h3{letter-spacing:-.01em}
@media (max-width:720px){.catcards{grid-template-columns:repeat(2,1fr)}.grid2{grid-template-columns:1fr}}
@media (max-width:560px){.hero h1{font-size:24px}.hero{padding:30px 0 22px}.ptitle{font-size:22px}nav.gnb a{padding:6px 7px;font-size:13px}.wrap{padding:0 15px}}
@media (prefers-color-scheme:dark){
 :root{--bg:#12141a;--fg:#e7e9ee;--mut:#9aa2b2;--line:#252a35;--soft:#181c24;--card:#161a22;--brand:#ff85a2;--brand-d:#ff6f92;--brand-soft:#2a1a22;--shadow:0 1px 2px rgba(0,0,0,.3),0 4px 16px rgba(0,0,0,.35)}
 header.top{background:rgba(18,20,26,.9)}
 .tag{color:#b8c0cf}.tag.money{background:#0f2a1e;color:#57d09a}
 .idesc,.tips li,.faq p,.prose{color:#b8c0cf}
 .notice{background:#241f10;border-color:#3d3413;color:#d8c78a}
 .calc .out{background:#2a1a22}
}
`;

// ---------- 광고/분석 스니펫 (승인·설정 시에만 삽입) ----------
function adfitHead() {
  return SITE.adfitUnit ? `<script async src="https://t1.daumcdn.net/kas/static/ba.min.js"></script>` : "";
}
export function adfitSlot() {
  if (!SITE.adfitUnit) return "";
  return `<div class="adslot"><ins class="kakao_ad_area" style="display:none" data-ad-unit="${escapeHtml(SITE.adfitUnit)}" data-ad-width="320" data-ad-height="100"></ins></div>`;
}
function gaHead() {
  if (!SITE.gaId) return "";
  const id = escapeHtml(SITE.gaId);
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}')</script>`;
}

// ---------- 쿠팡 파트너스 버튼 ----------
export function coupangButton(item, product) {
  const raw = product && product.coupangUrl;
  const isReal = raw && raw !== "PLACEHOLDER" && /^https?:\/\//.test(raw);
  const url = isReal
    ? raw
    : `https://www.coupang.com/np/search?q=${encodeURIComponent(item.coupangSearch || item.name || "")}`;
  const label = isReal ? "쿠팡에서 보기" : "쿠팡에서 검색";
  const pnote = product && product.note ? `<span class="tag">${escapeHtml(product.note)}</span>` : "";
  return `<div class="tags" style="margin-top:2px">${pnote}</div><a class="cbtn" href="${escapeHtml(url)}" target="_blank" rel="nofollow sponsored noopener">🛒 ${label}</a>`;
}

// 쿠팡 고지 박스 (링크 있는 페이지 상단)
function coupangNotice() {
  return `<div class="notice">${escapeHtml(SITE.coupangDisclosure)}</div>`;
}

// ---------- 항목 렌더 ----------
function renderItem(item, products) {
  const product = item.productKey ? products[item.productKey] : null;
  const badge = item.essential
    ? `<span class="badge ess">필수</span>`
    : `<span class="badge opt">선택</span>`;
  const whenTag = item.when ? `<span class="tag">🗓 ${escapeHtml(item.when)}</span>` : "";
  const priceTag = item.priceRange ? `<span class="tag money">💰 ${escapeHtml(item.priceRange)}</span>` : "";
  return `<div class="item">
  <div class="item-h"><h3>${escapeHtml(item.name)}</h3>${badge}</div>
  <div class="tags">${whenTag}${priceTag}</div>
  <p class="idesc">${escapeHtml(item.desc || "")}</p>
  ${coupangButton(item, product)}
</div>`;
}

// ---------- 공통 셸 ----------
function shell({ title, desc, canonical, body, jsonld = "" }) {
  return `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="icon" href="${FAVICON}">
${SITE.googleVerification ? `<meta name="google-site-verification" content="${escapeHtml(SITE.googleVerification)}">` : ""}
${SITE.naverVerification ? `<meta name="naver-site-verification" content="${escapeHtml(SITE.naverVerification)}">` : ""}
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(desc)}">
<link rel="canonical" href="${escapeHtml(canonical)}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${escapeHtml(SITE.name)}">
<meta name="robots" content="index,follow">
<style>${CSS}</style>
${adfitHead()}
${gaHead()}
${jsonld ? `<script type="application/ld+json">${jsonld}</script>` : ""}
</head>
<body>
<header class="top"><div class="wrap bar">
  <a class="logo" href="/">🍼 <span>베이비<b>레디</b></span></a>
  <nav class="gnb">
    <a href="/checklist.html">체크리스트</a>
    <a href="/tools/due-date.html">계산기</a>
    <a href="/about.html">소개</a>
  </nav>
</div></header>
<main>
${body}
</main>
<footer><div class="wrap">
  <p class="fbrand">${escapeHtml(SITE.name)}</p>
  <p>${escapeHtml(SITE.tagline)} · 출산 준비물 체크리스트와 육아 계산기.</p>
  <p class="disc">${escapeHtml(SITE.coupangDisclosure)}</p>
  <p class="disc">본 사이트의 준비물·가격·계산 정보는 참고용이며, <b>의료·법률 자문이 아닙니다.</b> 정확한 정보는 각 제품 판매처·의료기관·관계 기관에서 확인하세요.</p>
  <p><a href="/about.html">소개</a> · <a href="/privacy.html">개인정보처리방침</a> · <a href="/terms.html">이용약관·면책</a> · <a href="/disclosure.html">제휴 고지</a> · <a href="/contact.html">문의</a></p>
  <p>© ${escapeHtml(SITE.name)} · 정보 제공 목적</p>
</div></footer>
</body>
</html>`;
}

// ---------- 홈 검색 (클라이언트) ----------
function SEARCH_FN() {
  var idx = window.__IDX__ || [];
  var q = document.querySelector("#q"), box = document.querySelector("#results"), sec = document.querySelector("#searchsec");
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function run(){
    var v=(q.value||"").trim().toLowerCase();
    if(!v){sec.style.display="none";return}
    var r=idx.filter(function(a){return (a.t+" "+a.k).toLowerCase().indexOf(v)>=0}).slice(0,20);
    box.innerHTML=r.map(function(a){return '<a class="chip" href="'+a.u+'">'+esc(a.t)+'</a>'}).join("")||'<p class="lead">검색 결과가 없어요.</p>';
    sec.style.display="block";
  }
  if(q){var t;q.addEventListener("input",function(){clearTimeout(t);t=setTimeout(run,140)});}
  var b=document.querySelector("#sbtn");if(b)b.addEventListener("click",run);
}

// ---------- 홈 ----------
export function renderHome(categories, calculators, longtails, today) {
  const idx = buildIndex(categories, calculators, longtails);
  const totalItems = categories.reduce((n, c) => n + c.items.length, 0);
  const catCards = categories.map((c) =>
    `<a class="catcard" href="/list/${c.slug}.html"><div class="ic">${c.icon}</div><h3>${escapeHtml(c.name)}</h3><p>${c.items.length}개 항목</p></a>`
  ).join("");
  const toolCards = calculators.map((t) =>
    `<a class="tool" href="/tools/${t.slug}.html"><h3>${escapeHtml(t.title)}</h3><p>${escapeHtml(t.desc)}</p></a>`
  ).join("");
  const guideChips = longtails.map((g) =>
    `<a class="chip" href="/guide/${g.slug}.html">${escapeHtml(g.title.replace(/ 체크리스트$/, ""))}</a>`
  ).join("");

  const faq = [
    ["출산 준비물, 언제부터 사야 하나요?", "임신 중기(20주 전후)부터 천천히 준비하고, 카시트·출산가방처럼 퇴원 즉시 필요한 것은 예정일 2~3주 전까지 완비하는 것이 안전합니다. 젖병·기저귀·유모차처럼 아기 적응이 필요한 품목은 최소한만 먼저 사고 출산 후 늘리세요."],
    ["꼭 필요한 필수품만 알 수 있을까요?", "각 카테고리에서 '필수' 배지가 붙은 항목이 최소 준비물입니다. '가성비 준비물' 가이드에서는 필수품만 모아 볼 수 있습니다."],
    ["가격 정보는 정확한가요?", "제시된 가격대는 일반적인 시세 범위이며 시점·브랜드에 따라 다릅니다. 실제 가격과 구매는 쿠팡 등 판매처에서 최종 확인하세요."],
    ["이 사이트는 상품을 파나요?", "아닙니다. 준비물 정보를 정리해 드리고, 구매는 쿠팡 링크를 통해 이뤄집니다. 쿠팡 파트너스 활동으로 일정액의 수수료를 받을 수 있습니다."],
  ].map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join("");

  const body = `
<section class="hero"><div class="wrap">
  <h1>출산 준비물, 이 목록 하나면 끝</h1>
  <p class="sub">카테고리별 필수/선택 준비물을 준비 시기·가격대·이유와 함께. 출산예정일·육아휴직급여 계산기까지.</p>
  <div class="search">
    <input id="q" type="search" placeholder="준비물·계산기 검색 (예: 젖병, 카시트, 예정일)" autocomplete="off">
    <button id="sbtn" class="sbtn">검색</button>
  </div>
  <div id="searchsec" style="display:none"><div class="chiprow" id="results" style="margin-top:14px"></div></div>
  <div class="statrow">
    <div class="stat"><b>${categories.length}</b>준비물 카테고리</div>
    <div class="stat"><b>${totalItems}</b>정리된 준비물</div>
    <div class="stat"><b>${calculators.length}</b>육아 계산기</div>
  </div>
</div></section>

<div class="wrap">
  <div class="sec">카테고리별 준비물 체크리스트<span class="sub">필수/선택을 구분해 정리했어요</span></div>
  <div class="catcards">${catCards}</div>
  <div class="morelinks"><a class="chip" href="/checklist.html">📋 전체 통합 체크리스트 보기</a></div>

  <div class="sec">상황별 준비물 가이드<span class="sub">계절·쌍둥이·개월수별</span></div>
  <div class="chiprow">${guideChips}</div>

  <div class="sec">육아 계산기<span class="sub">출산예정일부터 육아휴직 급여까지</span></div>
  <div class="grid2">${toolCards}</div>
  ${adfitSlot()}

  <div class="sec">자주 묻는 질문</div>
  <div class="faq">${faq}</div>
</div>
<script>window.__IDX__=${JSON.stringify(idx)};(${SEARCH_FN.toString()})();</script>`;

  const jsonld = JSON.stringify({
    "@context": "https://schema.org", "@type": "WebSite",
    name: SITE.name, url: SITE.baseUrl, description: SITE.desc,
  });
  return shell({ title: `${SITE.name} — 출산 준비물 체크리스트 & 육아 계산기`, desc: SITE.desc, canonical: SITE.baseUrl + "/", body, jsonld });
}

// ---------- 카테고리 체크리스트 ----------
export function renderChecklist(cat, products, categories) {
  const items = cat.items.map((it) => renderItem(it, products)).join("");
  const tips = cat.tips && cat.tips.length
    ? `<div class="tips"><b>💡 ${escapeHtml(cat.name)} 팁</b><ul>${cat.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul></div>`
    : "";
  const others = categories.filter((c) => c.slug !== cat.slug)
    .map((c) => `<a class="chip" href="/list/${c.slug}.html">${c.icon} ${escapeHtml(c.name)}</a>`).join("");
  const essN = cat.items.filter((i) => i.essential).length;
  const body = `<div class="wrap">
  <div class="crumb"><a href="/">홈</a> › 준비물 체크리스트 › ${escapeHtml(cat.name)}</div>
  <h1 class="ptitle">${cat.icon} ${escapeHtml(cat.name)} 체크리스트</h1>
  <p class="lead">${escapeHtml(cat.intro)}</p>
  ${coupangNotice()}
  <div class="tags"><span class="tag">전체 ${cat.items.length}개</span><span class="tag money">필수 ${essN}개</span></div>
  ${tips}
  <div class="items">${items}</div>
  ${adfitSlot()}
  <div class="sec">다른 카테고리</div>
  <div class="chiprow">${others}</div>
</div>`;
  const jsonld = JSON.stringify({
    "@context": "https://schema.org", "@type": "ItemList",
    name: `${cat.name} 체크리스트`,
    itemListElement: cat.items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name })),
  });
  return shell({
    title: `${cat.name} 체크리스트 | ${SITE.name}`,
    desc: `${cat.name} — ${stripTags(cat.intro).slice(0, 110)}`,
    canonical: `${SITE.baseUrl}/list/${cat.slug}.html`, body, jsonld,
  });
}

// ---------- 통합 체크리스트 ----------
export function renderAllChecklist(categories, products) {
  const blocks = categories.map((cat) => {
    const items = cat.items.map((it) => renderItem(it, products)).join("");
    return `<div class="sec">${cat.icon} ${escapeHtml(cat.name)}<span class="sub">${escapeHtml(stripTags(cat.intro).slice(0, 70))}…</span></div><div class="items">${items}</div>`;
  }).join("");
  const total = categories.reduce((n, c) => n + c.items.length, 0);
  const body = `<div class="wrap">
  <div class="crumb"><a href="/">홈</a> › 전체 통합 체크리스트</div>
  <h1 class="ptitle">📋 출산 준비물 전체 체크리스트</h1>
  <p class="lead">8개 카테고리 ${total}개 준비물을 한 페이지에 모았습니다. 필수 항목부터 확인하고, 각 항목의 쿠팡 링크로 바로 비교해 보세요.</p>
  ${coupangNotice()}
  ${blocks}
</div>`;
  return shell({
    title: `출산 준비물 전체 체크리스트 (${total}개) | ${SITE.name}`,
    desc: `출산 준비물 8개 카테고리 ${total}개를 필수/선택으로 정리한 통합 체크리스트.`,
    canonical: `${SITE.baseUrl}/checklist.html`, body,
  });
}

// ---------- 롱테일 가이드 ----------
export function renderGuide(g, categories, products) {
  const catMap = new Map(categories.map((c) => [c.slug, c]));
  const emphasized = (g.emphasize || []).map((s) => catMap.get(s)).filter(Boolean);
  let itemsHtml = "";
  for (const c of emphasized) {
    let list = c.items;
    if (g.onlyEssential) list = list.filter((i) => i.essential);
    if (!list.length) continue;
    itemsHtml += `<div class="sec">${c.icon} ${escapeHtml(c.name)}</div><div class="items">${list.map((it) => renderItem(it, products)).join("")}</div>`;
  }
  if (g.extraItems && g.extraItems.length) {
    itemsHtml += `<div class="sec">＋ 이 상황에 특히 필요한 것</div><div class="items">${g.extraItems.map((it) => renderItem(it, products)).join("")}</div>`;
  }
  const qNote = g.quantityNote ? `<div class="notice">📦 ${g.quantityNote}</div>` : "";
  const otherGuides = ""; // 홈에서 탐색
  const body = `<div class="wrap">
  <div class="crumb"><a href="/">홈</a> › 상황별 가이드 › ${escapeHtml(g.title)}</div>
  <h1 class="ptitle">${escapeHtml(g.title)}</h1>
  <p class="lead">${g.intro}</p>
  ${coupangNotice()}
  ${qNote}
  ${itemsHtml}
  ${adfitSlot()}
  <div class="sec">전체 준비물이 궁금하다면</div>
  <div class="morelinks"><a class="chip" href="/checklist.html">📋 전체 통합 체크리스트</a>${categories.map((c) => `<a class="chip" href="/list/${c.slug}.html">${c.icon} ${escapeHtml(c.name)}</a>`).join("")}</div>
</div>`;
  return shell({
    title: `${g.title} | ${SITE.name}`,
    desc: g.desc,
    canonical: `${SITE.baseUrl}/guide/${g.slug}.html`, body,
  });
}

// ---------- 계산기 클라이언트 함수들 ----------
function CALC_DUE() {
  var C = window.__CALC__, G = C.gestationDays || 280;
  function $(s){return document.querySelector(s)}
  $("#run").addEventListener("click", function(){
    var v = $("#lmp").value; if(!v){alert("마지막 생리 시작일을 입력하세요");return}
    var lmp = new Date(v + "T00:00:00");
    var due = new Date(lmp.getTime() + G*86400000);
    var now = new Date(); now.setHours(0,0,0,0);
    var gd = Math.floor((now - lmp)/86400000);
    var w = Math.floor(gd/7), d = gd%7;
    var dday = Math.round((due - now)/86400000);
    var out = $("#out");
    var wk = gd>=0 ? ("현재 <b>임신 "+w+"주 "+d+"일</b>차") : "아직 계산 기준일 이전입니다";
    out.innerHTML = "출산예정일: <b>"+due.getFullYear()+"년 "+(due.getMonth()+1)+"월 "+due.getDate()+"일</b><br>"+wk+"<br>예정일까지 <b>"+(dday>=0?("D-"+dday):("D+"+(-dday)))+"</b>";
    out.className = "out show";
  });
}
function CALC_LEAVE() {
  var C = window.__CALC__, tiers = C.tiers||[], low = C.lowerBound||0;
  function $(s){return document.querySelector(s)}
  function won(n){return Math.round(n).toLocaleString("ko-KR")+"원"}
  $("#run").addEventListener("click", function(){
    var wage = Number(String($("#wage").value).replace(/[^0-9]/g,""));
    if(!wage){alert("월 통상임금을 원 단위로 입력하세요");return}
    var rows="", total=0;
    tiers.forEach(function(t){
      var m = Math.min(Math.max(wage*t.rate, low), t.upper);
      total += m*t.months;
      rows += "<tr><td>"+t.label+"</td><td>"+Math.round(t.rate*100)+"%</td><td>"+won(m)+"</td></tr>";
    });
    var out=$("#out");
    out.innerHTML = "<table><tr><th>기간</th><th>지급률</th><th>월 예상액</th></tr>"+rows+"</table><p style='margin:12px 0 0'>12개월 총 예상액: <b>"+won(total)+"</b></p>";
    out.className="out show";
  });
}
function CALC_VACCINE() {
  var C = window.__CALC__, sch = C.schedule||[];
  function $(s){return document.querySelector(s)}
  function esc(s){return String(s==null?"":s).replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c]})}
  $("#run").addEventListener("click", function(){
    var v=$("#birth").value; if(!v){alert("아기 생년월일을 입력하세요");return}
    var b=new Date(v+"T00:00:00"), rows="";
    sch.forEach(function(s){
      var d=new Date(b.getTime()); d.setMonth(d.getMonth()+s.months);
      var ds=d.getFullYear()+"."+(d.getMonth()+1)+"."+d.getDate();
      rows+="<tr><td>"+esc(s.vaccine)+"</td><td>"+(s.months===0?"출생 직후":s.months+"개월")+(s.note?" ("+esc(s.note)+")":"")+"</td><td><b>"+ds+"</b></td></tr>";
    });
    var out=$("#out");
    out.innerHTML="<table><tr><th>백신</th><th>시기</th><th>예상일</th></tr>"+rows+"</table>";
    out.className="out show";
  });
}
function CALC_COST() {
  function $(s){return document.querySelector(s)}
  function won(n){return Math.round(n).toLocaleString("ko-KR")+"원"}
  function num(id){return Number(String($(id).value).replace(/[^0-9]/g,""))||0}
  $("#run").addEventListener("click", function(){
    var jo=num("#jowon");
    var daily=num("#daily"), days=num("#days"), voucher=num("#voucher");
    var helper=Math.max(daily*days - voucher, 0);
    var out=$("#out"), cheaper = jo<helper?"산후조리원":"산후도우미";
    var diff=Math.abs(jo-helper);
    out.innerHTML="산후조리원 실부담: <b>"+won(jo)+"</b><br>산후도우미 실부담: <b>"+won(helper)+"</b> <span style='color:#71788a'>(일단가×일수 − 바우처)</span><br>➡ <b>"+cheaper+"</b>가 "+won(diff)+" 더 저렴";
    out.className="out show";
  });
}

const CALC_FN = { "due-date": CALC_DUE, "parental-leave": CALC_LEAVE, "vaccine": CALC_VACCINE, "postpartum-cost": CALC_COST };

function calcForm(type) {
  if (type === "due-date")
    return `<label for="lmp">마지막 생리 시작일 (LMP)</label><input id="lmp" type="date">`;
  if (type === "parental-leave")
    return `<label for="wage">월 통상임금 (원)</label><input id="wage" type="text" inputmode="numeric" placeholder="예: 3000000">`;
  if (type === "vaccine")
    return `<label for="birth">아기 생년월일</label><input id="birth" type="date">`;
  if (type === "postpartum-cost")
    return `<label for="jowon">산후조리원 비용 (원, 총액)</label><input id="jowon" type="text" inputmode="numeric" placeholder="예: 3000000">
<label for="daily">산후도우미 하루 단가 (원)</label><input id="daily" type="text" inputmode="numeric" placeholder="예: 120000">
<label for="days">이용 일수</label><input id="days" type="text" inputmode="numeric" placeholder="예: 14">
<label for="voucher">정부 바우처 지원액 (원, 없으면 0)</label><input id="voucher" type="text" inputmode="numeric" placeholder="예: 800000">`;
  return "";
}

// ---------- 계산기 페이지 ----------
export function renderCalculator(calc, categories) {
  const fn = CALC_FN[calc.type];
  const catMap = new Map(categories.map((c) => [c.slug, c]));
  const related = (calc.relatedCategories || []).map((s) => catMap.get(s)).filter(Boolean)
    .map((c) => `<a class="chip" href="/list/${c.slug}.html">${c.icon} ${escapeHtml(c.name)}</a>`).join("");
  const otherTools = ""; // via home
  const body = `<div class="wrap">
  <div class="crumb"><a href="/">홈</a> › 계산기 › ${escapeHtml(calc.title)}</div>
  <h1 class="ptitle">${escapeHtml(calc.title)}</h1>
  <p class="lead">${calc.intro}</p>
  <div class="calc">
    ${calcForm(calc.type)}
    <button id="run" class="cbtn2">계산하기</button>
    <div id="out" class="out"></div>
  </div>
  <div class="notice">${escapeHtml(calc.disclaimer)}</div>
  <div class="prose"><h2>사용 안내</h2><p>${escapeHtml(calc.howto)}</p></div>
  ${adfitSlot()}
  ${related ? `<div class="sec">관련 준비물</div><div class="chiprow">${related}</div>` : ""}
</div>
<script>window.__CALC__=${JSON.stringify(calc.constants || {})};(${fn.toString()})();</script>`;
  return shell({
    title: `${calc.title} | ${SITE.name}`,
    desc: calc.desc,
    canonical: `${SITE.baseUrl}/tools/${calc.slug}.html`, body,
  });
}

// ---------- 정적 페이지 ----------
export function staticPages(today) {
  const email = escapeHtml(SITE.contactEmail);
  const P = (path, title, desc, heading, html) => ({ path, title, desc, body: `<div class="wrap"><div class="crumb"><a href="/">홈</a> › ${escapeHtml(heading)}</div><h1 class="ptitle">${escapeHtml(heading)}</h1><div class="prose">${html}</div></div>`, canonical: SITE.baseUrl + path });
  return [
    P("/about.html", `소개 | ${SITE.name}`, `${SITE.name} 소개`, "소개",
      `<p>${escapeHtml(SITE.name)}는 예비·초보 부모가 <b>출산 준비물</b>을 쉽게 정리하고, 출산·육아에 필요한 계산을 빠르게 할 수 있도록 만든 정보 서비스입니다.</p>
       <p>준비물은 단순 나열이 아니라 <b>필수/선택 구분, 준비 시기, 대략적 가격대, 왜 필요한지</b>를 함께 정리했습니다. 출산예정일·육아휴직 급여·예방접종 스케줄·산후조리 비용을 계산하는 도구도 제공합니다.</p>
       <p>구매는 각 항목의 쿠팡 링크를 통해 이뤄지며, 이는 쿠팡 파트너스 활동의 일환으로 일정액의 수수료를 받을 수 있습니다. 자세한 내용은 <a href="/disclosure.html">제휴 고지</a>를 참고하세요.</p>`),
    P("/privacy.html", `개인정보처리방침 | ${SITE.name}`, "개인정보처리방침", "개인정보처리방침",
      `<p>${escapeHtml(SITE.name)}(이하 "사이트")는 이용자의 개인정보를 소중히 다룹니다. 본 사이트는 회원가입·로그인 기능이 없으며 이용자로부터 이름·연락처 등 개인정보를 <b>직접 수집하지 않습니다.</b></p>
       <h2>쿠키 및 제3자 서비스</h2>
       <p>본 사이트는 서비스 운영과 광고·제휴를 위해 다음의 제3자 서비스를 이용할 수 있으며, 이 과정에서 쿠키가 사용될 수 있습니다.</p>
       <p>• <b>쿠팡 파트너스</b>: 제휴 링크를 통한 구매 추적을 위해 쿠키가 사용될 수 있습니다.<br>
          • <b>카카오 애드핏</b>: 광고 노출·측정을 위해 쿠키가 사용될 수 있습니다.<br>
          • <b>Google AdSense</b>(향후 도입 시): 관심 기반 광고를 위해 쿠키가 사용될 수 있으며, 이용자는 Google 광고 설정에서 맞춤 광고를 해제할 수 있습니다.<br>
          • <b>Google Analytics</b>(도입 시): 익명화된 방문 통계 수집에 사용됩니다.</p>
       <p>이용자는 브라우저 설정에서 쿠키 저장을 거부할 수 있으며, 이 경우 일부 기능이 제한될 수 있습니다.</p>
       <h2>문의</h2><p>개인정보 관련 문의: <a href="mailto:${email}">${email}</a></p>
       <p>본 방침은 ${escapeHtml(today)}부터 적용됩니다.</p>`),
    P("/terms.html", `이용약관·면책 | ${SITE.name}`, "이용약관 및 면책", "이용약관·면책",
      `<p>본 사이트가 제공하는 준비물 목록·가격대·계산 결과 등 모든 정보는 <b>참고용</b>이며, 정확성·완전성을 보장하지 않습니다.</p>
       <h2>의료·법률 면책</h2>
       <p>예방접종 스케줄, 육아휴직 급여 등 계산 결과는 표준 정보를 바탕으로 한 <b>추정치</b>로, 의료·법률·재정 자문이 아닙니다. 실제 접종·급여·제도는 반드시 소아청소년과, 질병관리청, 고용노동부 등 <b>관계 기관</b>에서 확인하시기 바랍니다.</p>
       <h2>제휴 링크</h2>
       <p>본 사이트의 상품 링크 중 일부는 쿠팡 파트너스 등 제휴 링크로, 이를 통한 구매 시 사이트가 일정액의 수수료를 받을 수 있습니다. 상품 가격·재고·배송은 판매처 기준이며 구매 시점에 확인해야 합니다.</p>
       <p>본 사이트는 정보 제공으로 인한 어떠한 직접·간접 손해에 대해서도 책임을 지지 않습니다.</p>`),
    P("/disclosure.html", `제휴 고지 | ${SITE.name}`, "쿠팡 파트너스 제휴 고지", "제휴 고지",
      `<p style="font-size:16px"><b>${escapeHtml(SITE.coupangDisclosure)}</b></p>
       <p>${escapeHtml(SITE.name)}는 상품 구매 링크로 쿠팡 파트너스를 이용합니다. 이용자가 본 사이트의 링크를 통해 상품을 구매하면, 사이트는 이에 따른 일정액의 수수료를 제공받습니다.</p>
       <p>이 수수료는 <b>구매자의 결제 금액에 영향을 주지 않으며</b>, 사이트 운영과 콘텐츠 제작에 사용됩니다. 특정 상품을 링크했다고 해서 그 상품이 최선임을 보장하지는 않으며, 구매 결정과 최종 가격·조건 확인은 이용자 본인의 몫입니다.</p>
       <p>공정거래위원회 「추천·보증 등에 관한 표시·광고 심의규정」에 따라 경제적 이해관계를 위와 같이 고지합니다.</p>`),
    P("/contact.html", `문의 | ${SITE.name}`, "문의 및 제휴", "문의",
      `<p>서비스 개선 제안, 정보 오류 신고, 제휴·광고 문의는 아래 이메일로 보내 주세요.</p>
       <p>📧 <a href="mailto:${email}">${email}</a></p>
       <p>제품 정보에 오류가 있거나 최신 정보로 업데이트가 필요하면 알려 주시면 반영하겠습니다.</p>`),
  ];
}
export function renderStaticPage(p) {
  return shell({ title: p.title, desc: p.desc, canonical: p.canonical, body: p.body });
}

// ---------- 검색 인덱스 ----------
function buildIndex(categories, calculators, longtails) {
  const idx = [];
  for (const c of categories) {
    idx.push({ t: c.name + " 체크리스트", u: `/list/${c.slug}.html`, k: c.items.map((i) => i.name).join(" ") });
    for (const it of c.items) idx.push({ t: it.name, u: `/list/${c.slug}.html`, k: (it.coupangSearch || "") + " " + c.name });
  }
  for (const g of longtails) idx.push({ t: g.title, u: `/guide/${g.slug}.html`, k: g.desc });
  for (const t of calculators) idx.push({ t: t.title, u: `/tools/${t.slug}.html`, k: t.desc });
  return idx;
}
export function searchIndex(categories, calculators, longtails) {
  return buildIndex(categories, calculators, longtails);
}

// ---------- 사이트맵 / robots ----------
export function renderSitemap(paths, today) {
  const urls = paths.map((p) =>
    `  <url><loc>${SITE.baseUrl}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}
export const ROBOTS = `User-agent: *
Allow: /
Sitemap: ${SITE.baseUrl}/sitemap.xml
`;
