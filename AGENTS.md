# studio-foundation-web

Site public de [studio-foundation.org](https://studio-foundation.org).

Next.js 16.2.6 · React 19 · TypeScript 5 (strict) · next-intl 4.12 · @arianeguay/design-system

---

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16 App Router |
| i18n | next-intl 4 — locales `en` (default) + `fr` |
| Design system | `@arianeguay/design-system` (publié sur GitHub Packages) |
| Styling | CSS custom properties via DS + CSS Modules locaux si besoin |
| Package manager | pnpm |
| Runtime | Node.js, en conteneur sur apollon (`docker-compose.yml`), servi par le tunnel Cloudflare |

---

## Routing

Routes sous `src/app/[locale]/`. Middleware next-intl dans `src/proxy.ts`.

- **EN** — sans préfixe : `/`, `/mission`, `/charter`, `/install`, `/contribute`
- **FR** — avec préfixe : `/fr`, `/fr/mission`, `/fr/charter`, etc.
- `localeDetection: false` — jamais de redirect basé sur `Accept-Language`

Source unique pour la navigation : `src/lib/nav.ts` — `NAV_KEYS`, `NAV_HREFS`, `GITHUB_URL`. Ne pas hardcoder des chemins ailleurs.

---

## Design system

Ce repo **consomme** `@arianeguay/design-system` — ne pas y dupliquer les composants.

### Import des styles globaux
```ts
// src/app/[locale]/layout.tsx (le layout racine)
import '@arianeguay/design-system/styles';
```

### Import des composants
```tsx
import { Button, Tag, WarmSection, PageHero, SectionHeader, RichText, YamlPreview, YamlPreviewDark, Y, FadeIn } from '@arianeguay/design-system';
```

### Résolution des CSS modules (next.config.ts)

`transpilePackages` makes Next recompile the package source, so the design system's CSS modules resolve, in `next dev` and `next build` alike. No bundler alias to `src/index.ts` is needed: the production build renders the CSS modules without one.

Do not remove `transpilePackages`.

### Composants locaux (`src/components/system/`)
Seuls les composants **spécifiques à Studio Foundation Web** vivent ici :
- `LangSwitch.tsx` — switcher EN/FR client component
- `LocaleButton.tsx` — the DS `Button` with the locale-aware `Link`, for every internal button (a bare `Button` drops the `/fr` prefix)

Tout le reste vient du package partagé.

---

## i18n

Fichiers : `messages/en.json` et `messages/fr.json`.

- `useTranslations()` et `useLocale()` fonctionnent en Server et Client Components — appeler directement dans le composant, pas de prop-drilling
- Client Component qui appelle `useTranslations()` → son namespace doit figurer dans les `messages` de `NextIntlClientProvider` (`src/app/[locale]/layout.tsx`), sinon la page affiche les clés brutes. Rien à ajouter pour un Server Component
- HTML dans les traductions → clés fractionnées (`title_start` / `title_accent` / `title_end`), pas de markup inline
- `t.raw('key')` + `<RichText>` si la chaîne contient du HTML

---

## Déviations visuelles Studio (STU-328)

À cette étape (STU-327), l'identité visuelle est celle du portfolio brut — **aucune déviation**. Les surcharges visuelles Studio (wordmark `[Studio.]`, dominante dark, textures grid) sont gérées dans STU-328 via overrides de tokens CSS.

---

## Do Not

- Copier des composants depuis `@arianeguay/design-system` en local — les importer depuis le package
- Hardcoder des couleurs hex — tout passe par les tokens du DS
- Utiliser `dangerouslySetInnerHTML` hors de `<RichText>`
- Hardcoder des chemins de navigation — utiliser `src/lib/nav.ts`
- Remove `transpilePackages` from `next.config.ts`: the design system's CSS modules would stop resolving
