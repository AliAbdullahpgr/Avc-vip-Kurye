# App Review Report

Date: 2026-03-08
Project: `d:\Downloads\stuff\delivery`
Status: Historical snapshot. The issues listed below were resolved in the follow-up remediation pass on 2026-03-08.

## Executive Summary

The app builds and type-checks, but it is not in a clean release state. The highest-risk issues are outdated dependencies with known security advisories, broken static-quality gates, and several user-facing interaction defects in the main landing page.

## Findings

### 1. High: Known dependency vulnerabilities are present

- `npm audit` reports 14 vulnerabilities: 6 high, 5 moderate, 3 low.
- Direct dependencies include vulnerable versions of `react-router-dom` and `vite`.
- Evidence:
  - [package.json](/d:/Downloads/stuff/delivery/package.json#L58)
  - [package.json](/d:/Downloads/stuff/delivery/package.json#L86)
- Notable audit items:
  - `react-router-dom` / `react-router`: high severity advisories
  - `vite`: multiple advisories including Windows path-handling issues
  - `rollup`: high severity advisory
- Impact:
  - Leaves the app and its toolchain on versions with public advisories.

### 2. Medium: Two prominent controls are dead UI

- The header menu button renders as interactive but has no handler.
- The `Paylaş` action also renders as a button with no `onClick` or `href`.
- Evidence:
  - [src/pages/Index.tsx](/d:/Downloads/stuff/delivery/src/pages/Index.tsx#L18)
  - [src/pages/Index.tsx](/d:/Downloads/stuff/delivery/src/pages/Index.tsx#L68)
  - [src/pages/Index.tsx](/d:/Downloads/stuff/delivery/src/pages/Index.tsx#L112)
- Impact:
  - Users can tap visible CTAs and get no result.

### 3. Medium: WhatsApp CTA link format is risky

- The WhatsApp link is built from a phone number that includes a leading `+`.
- All WhatsApp CTAs reuse this constant.
- Evidence:
  - [src/pages/Index.tsx](/d:/Downloads/stuff/delivery/src/pages/Index.tsx#L10)
  - [src/pages/Index.tsx](/d:/Downloads/stuff/delivery/src/pages/Index.tsx#L11)
  - [src/pages/Index.tsx](/d:/Downloads/stuff/delivery/src/pages/Index.tsx#L171)
  - [src/pages/Index.tsx](/d:/Downloads/stuff/delivery/src/pages/Index.tsx#L255)
  - [src/pages/Index.tsx](/d:/Downloads/stuff/delivery/src/pages/Index.tsx#L273)
- Impact:
  - If `wa.me` rejects the `+` form, the primary conversion path fails in multiple places.

### 4. Medium: Lint is currently failing

- `npm run lint` exits non-zero.
- The concrete errors are in generated/shared UI code, config, and the main page.
- Evidence:
  - [src/components/ui/command.tsx](/d:/Downloads/stuff/delivery/src/components/ui/command.tsx#L24)
  - [src/components/ui/textarea.tsx](/d:/Downloads/stuff/delivery/src/components/ui/textarea.tsx#L5)
  - [src/pages/Index.tsx](/d:/Downloads/stuff/delivery/src/pages/Index.tsx#L117)
  - [tailwind.config.ts](/d:/Downloads/stuff/delivery/tailwind.config.ts#L90)
- Impact:
  - There is no clean static-analysis baseline, which makes regressions harder to detect in CI.

### 5. Medium: Test coverage is effectively absent

- The only test is a placeholder assertion.
- None of the real app behavior is covered.
- Evidence:
  - [src/test/example.test.ts](/d:/Downloads/stuff/delivery/src/test/example.test.ts#L1)
- Impact:
  - Splash flow, CTA behavior, routing, FAQ interaction, and metadata changes can regress without detection.

### 6. Low-Medium: Splash screen effect does not fully clean up timers

- The interval is cleared on unmount, but the nested `setTimeout` is not.
- If the component unmounts or the user skips during the 300 ms transition window, stale callbacks can still run.
- Evidence:
  - [src/components/SplashScreen.tsx](/d:/Downloads/stuff/delivery/src/components/SplashScreen.tsx#L93)
  - [src/components/SplashScreen.tsx](/d:/Downloads/stuff/delivery/src/components/SplashScreen.tsx#L98)
  - [src/components/SplashScreen.tsx](/d:/Downloads/stuff/delivery/src/components/SplashScreen.tsx#L109)
- Impact:
  - Minor state-management bug risk and harder-to-reason-about lifecycle behavior.

### 7. Low-Medium: SEO and social metadata still contain template leftovers

- The document language is `en`, but the site content is Turkish.
- There is a leftover TODO comment in the document head.
- Open Graph and Twitter metadata still reference `MotoKurye Express` and `@Lovable`, not the current brand.
- Evidence:
  - [index.html](/d:/Downloads/stuff/delivery/index.html#L2)
  - [index.html](/d:/Downloads/stuff/delivery/index.html#L6)
  - [index.html](/d:/Downloads/stuff/delivery/index.html#L17)
  - [index.html](/d:/Downloads/stuff/delivery/index.html#L19)
  - [index.html](/d:/Downloads/stuff/delivery/index.html#L20)
  - [index.html](/d:/Downloads/stuff/delivery/index.html#L21)
  - [index.html](/d:/Downloads/stuff/delivery/index.html#L22)
- Impact:
  - Social previews and search metadata can show the wrong brand and weaker language targeting.

### 8. Low: NotFound behavior is noisy and bypasses client routing

- The 404 page logs expected navigation misses as `console.error`.
- The return link uses a plain anchor, causing a full reload instead of client-side navigation.
- Evidence:
  - [src/pages/NotFound.tsx](/d:/Downloads/stuff/delivery/src/pages/NotFound.tsx#L7)
  - [src/pages/NotFound.tsx](/d:/Downloads/stuff/delivery/src/pages/NotFound.tsx#L16)
- Impact:
  - Noisy error logs and a less polished routing experience.

## Verification Results

- `npm.cmd install`: passed
- `npm.cmd run build`: passed
- `npx.cmd tsc -p tsconfig.app.json --noEmit`: passed
- `npx.cmd tsc -p tsconfig.node.json --noEmit`: passed
- `npm.cmd run test`: passed
- `npm.cmd run lint`: failed
- `npm.cmd audit --json`: failed with vulnerabilities reported

## Recommended Next Steps

1. Update `react-router-dom`, `vite`, and other vulnerable packages, then re-run `npm audit`.
2. Fix dead CTAs on the landing page or remove them until they are functional.
3. Replace the WhatsApp link generation with a validated digits-only format.
4. Clean the lint errors so `npm run lint` is a usable CI gate.
5. Replace the placeholder test with behavior-based tests for the landing page.
6. Correct metadata and branding in `index.html`.
