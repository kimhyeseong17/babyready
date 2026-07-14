# 베이비레디 (babyready)

출산·육아 준비물 체크리스트 + 육아 계산기. **유틸(계산기) + 쿠팡 파트너스 제휴** 하이브리드 정적 사이트.
의존성 0 순수 Node 정적 생성기 — `data/*.json` → `dist/`. Netlify에 git push하면 자동 빌드·배포.

## 무엇을 만드나

- **카테고리별 준비물 체크리스트** 8종(수유·기저귀·수면·외출·목욕·의류·산모·안전) — 항목마다 필수/선택·준비시기·가격대·이유 + 쿠팡 링크
- **상황별 가이드** 7종(겨울/여름/쌍둥이/가성비/개월수별) — SEO 롱테일
- **육아 계산기** 4종(출산예정일 D-day·육아휴직 급여·예방접종 스케줄·산후조리 비용 비교)
- 통합 체크리스트 + 개인정보처리방침·이용약관·제휴고지 등 필수 페이지 + sitemap/robots/search-index

## 빌드 · 로컬 확인

```bash
# node가 PATH에 없으면 전체 경로 사용
NODE="/c/Program Files/nodejs/node.exe"

"$NODE" scripts/build.mjs   # data/*.json → dist/ 생성
"$NODE" scripts/serve.mjs   # http://localhost:4321 에서 dist/ 확인 (PORT 로 변경 가능)
```

## 콘텐츠 수정

전부 `data/*.json`만 고치면 되고 코드는 건드리지 않습니다.

| 파일 | 내용 |
|------|------|
| `data/site.json` | 사이트명·baseUrl·검색엔진 인증코드·애드핏 코드·GA·쿠팡 고지문 |
| `data/categories.json` | 준비물 카테고리·항목 (핵심 콘텐츠) |
| `data/products.json` | 쿠팡 추천상품 링크 (`productKey` → `coupangUrl`) |
| `data/longtail.json` | 상황별 가이드 페이지 정의 |
| `data/calculators.json` | 계산기 SEO 텍스트 + 정책 상수(급여요율·접종일정) |

## 💰 쿠팡 파트너스 링크 채우기 (승인 후)

1. [쿠팡 파트너스](https://partners.coupang.com/) 가입·승인(영업일 1~3일). 승인엔 링크를 게시한 SNS/채널 스크린샷이 필요합니다.
2. 추천할 상품의 **파트너스 딥링크**를 만든다.
3. `data/products.json`에서 해당 상품의 `"coupangUrl": "PLACEHOLDER"` 를 실제 딥링크로 교체한다.
4. 재빌드 → `git push` → 자동 배포.

> `coupangUrl`이 `PLACEHOLDER`인 동안에는 빌드 시 **쿠팡 검색 URL로 폴백**됩니다.
> 즉 승인 전에도 사이트는 완성·색인되고, 링크를 채우면 수익만 켜집니다. **코드 수정은 필요 없습니다.**

## 광고 붙이기 (선택)

- **카카오 애드핏**: 승인 후 `data/site.json`의 `"adfitUnit"`에 광고단위 코드를 넣으면 각 페이지에 광고 슬롯이 삽입됩니다(빈 값이면 미삽입).
- **구글 애드센스**: 콘텐츠가 쌓인 뒤 도입 권장(2026년 심사 강화). 필수 페이지(개인정보처리방침 등)는 이미 준비되어 있습니다.
- **Google Analytics**: `"gaId"`에 측정 ID를 넣으면 삽입됩니다.

## 배포 (git push → Netlify 자동)

1. `git init` → 커밋 (로컬 빌드·검증 완료 후)
2. GitHub 저장소 생성 → `git remote add origin ...` → `git push -u origin main`
3. Netlify에서 저장소 연결 → `netlify.toml`(`command=node scripts/build.mjs`, `publish=dist`) 자동 인식 → 배포
4. 배포 URL 확보 후 `data/site.json`의 `baseUrl`을 실제 주소로 교체 → 재빌드·재push (canonical/sitemap 정확화)
5. Google Search Console·네이버 서치어드바이저에 소유확인 코드(`googleVerification`/`naverVerification`) 넣고 sitemap 제출

> 배포는 **`git push`로만** 합니다. CLI 직접 배포 금지.

## 구조

```
babyready/
  scripts/  lib.mjs(템플릿·렌더러·계산기) · build.mjs(생성) · serve.mjs(로컬)
  data/     site · categories · products · longtail · calculators (.json)
  dist/     생성 결과(배포 대상, git 무시)
```
