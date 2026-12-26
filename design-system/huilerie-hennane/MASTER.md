# Design System Master — Huilerie Hennane

> **Source of Truth** générée via `ui-ux-pro-max` (*Nature Distilled* + *Storytelling / Hero-Centric*) et calibrée pour **Huilerie Hennane** (moulin traditionnel à huile d'olive à Sabra, Wilaya de Tlemcen, Algérie — fondé dans les années 1970).
> **Direction Artistique** : **Artisanal Editorial / Terroir Méditerranéen Authentique** — maison de terroir haut de gamme, sobre, chaleureuse, photographique. Zéro esthétique SaaS, zéro template IA.

---

## 1. Design Dials (`ui-ux-pro-max`)

| Axe | Valeur | Traduction concrète |
|---|---|---|
| **Variance** | `7 / 10` | Compositions éditoriales asymétriques sur grille 12 colonnes (5/7, 4/8, 7/5), cadres photographiques décalés, chiffres monumentaux. |
| **Motion** | `5 / 10` | Micro-interactions sobres (`180–250ms`), apparitions éditoriales douces (`ease-editorial: cubic-bezier(0.22, 1, 0.36, 1)`), parallaxe légère et respect absolu de `prefers-reduced-motion`. |
| **Density** | `3 / 10` | Respiration éditoriale généreuse (`clamp(5rem, 3.5rem + 6vw, 9rem)` entre sections), filets fins `1px`, zéro surcharge. |

---

## 2. Palette Terroir & Audit WCAG 2.1 (≥ 4.5:1 garanti)

### Tokens couleurs (`src/index.css` — `@theme`)

| Rôle | Token Tailwind v4 | Hex | Usage strict |
|---|---|---|---|
| **Fond principal (pierre / lin clair)** | `bg-linen` (`--color-linen`) | `#F7F4EE` | Fond éditorial principal des sections claires |
| **Surface secondaire (sable chaud)** | `bg-sand` (`--color-sand`) | `#EFE9DD` | Alternance de sections, encarts de citations, panneaux |
| **Surface tertiaire / bordure chaude** | `bg-stone` (`--color-stone`) | `#E4DCCB` | Séparateurs doux, badges de terroir |
| **Surface papier** | `bg-parchment` (`--color-parchment`) | `#FBF9F5` | Champs de formulaire, surfaces d'accentuation subtiles |
| **Encre principale (charbon olive)** | `text-ink` (`--color-ink`) | `#1C1E19` | Titres et corps de texte sur fonds clairs |
| **Encre secondaire** | `text-ink-muted` (`--color-ink-muted`) | `#4E5348` | Paragraphes narratifs, descriptions |
| **Encre subtile** | `text-ink-subtle` (`--color-ink-subtle`) | `#5B6054` | Légendes photographiques, dates, mentions |
| **Accent primaire (vert olivier profond)** | `bg-olive` / `text-olive` (`--color-olive`) | `#2D3E29` | Boutons principaux, titres d'ancrage, blocs forts |
| **Vert olivier nuit (canvas photo/footer)** | `bg-olive-night` (`--color-olive-night`) | `#121810` | Fond Hero photographique, section Contact & Footer |
| **Vert olivier profond intermédiaire** | `bg-olive-deep` (`--color-olive-deep`) | `#1B2718` | Surfaces internes sur fonds sombres (formulaire, nav) |
| **Accent secondaire (or huile d'olive)** | `bg-gold` / `border-gold` (`--color-gold`) | `#B88A2E` | Boutons or avec texte `ink`, filets décoratifs, accents sur `olive-night` |
| **Or texte accessible (sur fonds clairs)** | `text-gold-ink` (`--color-gold-ink`) | `#825D15` | Surtitres / eyebrows / liens dorés sur `linen` & `sand` |
| **Or lumineux (sur fonds olivier)** | `text-gold-light` (`--color-gold-light`) | `#D8AC52` | Surtitres / liens dorés / numéros sur `olive`, `olive-deep`, `olive-night` |
| **Filet éditorial clair / sombre** | `border-hairline` / `border-hairline-dark` | `#D8CFBE` / `#2F3C2B` | Traits fins `1px` qui structurent la grille sans boîtes lourdes |

### Matrice de contraste vérifiée mathématiquement (WCAG 2.1)

| Paire (Texte sur Fond) | Ratio | Niveau | Statut |
|---|---:|---|---|
| `#1C1E19` (`ink`) sur `#F7F4EE` (`linen`) | **15.31:1** | AAA | Validé |
| `#1C1E19` (`ink`) sur `#EFE9DD` (`sand`) | **13.91:1** | AAA | Validé |
| `#4E5348` (`ink-muted`) sur `#F7F4EE` (`linen`) | **7.21:1** | AAA | Validé |
| `#4E5348` (`ink-muted`) sur `#EFE9DD` (`sand`) | **6.54:1** | AA | Validé |
| `#5B6054` (`ink-subtle`) sur `#EFE9DD` (`sand`) | **5.35:1** | AA | Validé |
| `#2D3E29` (`olive`) sur `#F7F4EE` (`linen`) | **10.44:1** | AAA | Validé |
| `#F7F4EE` (`linen`) sur `#2D3E29` (`olive`) | **10.44:1** | AAA | Validé |
| `#F7F4EE` (`linen`) sur `#121810` (`olive-night`) | **16.44:1** | AAA | Validé |
| `#1C1E19` (`ink`) sur `#B88A2E` (`gold` CTA) | **5.37:1** | AA | Validé |
| `#825D15` (`gold-ink`) sur `#F7F4EE` (`linen`) | **5.43:1** | AA | Validé |
| `#825D15` (`gold-ink`) sur `#EFE9DD` (`sand`) | **4.93:1** | AA | Validé |
| `#B88A2E` (`gold`) sur `#121810` (`olive-night`) | **5.77:1** | AA | Validé |
| `#D8AC52` (`gold-light`) sur `#2D3E29` (`olive`) | **5.43:1** | AA | Validé |

> **Règle d'or WCAG** : `#B88A2E` n'est **jamais** utilisé comme petit texte sur `#F7F4EE` (2.85:1) ou `#EFE9DD` (2.59:1). Sur fond clair, on utilise systématiquement `text-gold-ink` (`#825D15`, ≥ 4.93:1). `#B88A2E` sert aux fonds de boutons avec texte `#1C1E19` (5.37:1), aux filets décoratifs et aux textes sur `#121810` (5.77:1).

---

## 3. Typographie Bilingue FR (LTR) + AR (RTL)

| Rôle | Français (`dir="ltr"`) | Arabe (`dir="rtl"`) | Justification |
|---|---|---|---|
| **Display / Titres (`font-display`)** | **Fraunces** (variable `opsz`, graisses 400–700 + italique) | **Amiri** (400, 700 + italique) | Serif organique à empattements sculptés évoquant l'imprimé méditerranéen & l'artisanat ; Amiri apporte la même noblesse calligraphique classique en arabe. |
| **Corps / UI (`font-sans`)** | **Plus Jakarta Sans** (300–700) | **IBM Plex Sans Arabic** (300–700) | Humaniste, très lisible à toutes les tailles, parfaite harmonie de hauteur d'x entre FR et AR. |

### Échelle typographique fluide (`clamp()` — 360px à 1920px+)

| Token | Formule `clamp()` | 360px | 1440px+ | Line-height | Usage |
|---|---|---|---|---|---|
| `text-hero` | `clamp(2.5rem, 1.55rem + 4.2vw, 5.25rem)` | `40px` | `84px` | `1.04` | Titre principal Hero |
| `text-h1` | `clamp(2.125rem, 1.5rem + 2.75vw, 3.75rem)` | `34px` | `60px` | `1.08` | Titres de pages / statements |
| `text-h2` | `clamp(1.75rem, 1.35rem + 1.8vw, 3rem)` | `28px` | `48px` | `1.14` | Titres de sections éditoriales |
| `text-h3` | `clamp(1.3125rem, 1.125rem + 0.85vw, 1.875rem)` | `21px` | `30px` | `1.24` | Sous-titres narratifs & étapes |
| `text-lead` | `clamp(1.0625rem, 0.98rem + 0.35vw, 1.25rem)` | `17px` | `20px` | `1.65` | Chapeaux & citations éditoriales |
| `text-body` | `clamp(0.96875rem, 0.94rem + 0.14vw, 1.0625rem)` | `15.5px` | `17px` | `1.70` | Corps de texte (`max-w-[65ch]`) |
| `text-eyebrow` | `0.75rem` | `12px` | `12px` | `1.40` | Surtitres majuscules (`tracking-[0.18em]` en FR, `tracking-normal` en AR RTL) |
| `text-stat` | `clamp(2.25rem, 1.6rem + 2.8vw, 4rem)` | `36px` | `64px` | `1.00` | Grands chiffres éditoriaux (`1970`, `50+`, `01–04`) |

### Règles RTL (`html[dir="rtl"]`)
- Bascule automatique des variables `--ds-font-display` et `--ds-font-sans`.
- Suppression automatique du `letter-spacing` sur les textes arabes (préserve les ligatures).
- Propriétés logiques CSS privilégiées (`ps-*`, `pe-*`, `ms-*`, `me-*`, `border-s`, `text-start`) pour un miroir RTL natif sans correctifs ad-hoc.

---

## 4. Règles Anti-Slop & Composition Éditoriale

1. **Zéro emoji comme icône** : uniquement des icônes SVG fines **Lucide** (`lucide-react`, `strokeWidth={1.5}`), y compris un favicon SVG minimal.
2. **Zéro grille 3 colonnes de cartes identiques** :
   - **Hero** : composition éditoriale asymétrique sur photographie plein cadre avec bandeau de repères en bas (`1970` · `Sabra, Tlemcen` · `Pression à froid`) et contrôles sobres (ou `liquid-glass` ciblés si souhaité dans la phase suivante).
   - **Notre Histoire** : grille 12 colonnes asymétrique (`lg:col-span-7` récit + chronologie verticale sur filet fin `1px` / `lg:col-span-5` photographie verticale grand format + chiffre monumental `50+` hors boîte générique).
   - **Notre Huile** : composition inversée (`lg:col-span-6` visuel photographique éditorial sans carte plastique / `lg:col-span-6` fiche de dégustation structurée par filets horizontaux `1px` + citation typographique en `Fraunces` italique / `Amiri`).
   - **Savoir-faire** : séquence éditoriale numérotée (`01` → `04`) en grille asymétrique 2×2 ou liste éditoriale à filets horizontaux avec numéros monumentaux `text-stat` — jamais 4 petites boîtes centrées identiques.
   - **Contact & Footer** : diptyque sombre `bg-olive-night` (`lg:col-span-5` coordonnées alignées horizontalement avec icônes Lucide fines / `lg:col-span-7` formulaire épuré sur surface `bg-olive-deep`).
3. **Zéro dégradé néon, violet, bleu ou effets "SaaS glow"** : uniquement des teintes naturelles (lin, sable, pierre, charbon olive, vert olivier, or d'olive) et des scrims photo noir-olive discrets.

---

## 5. Grille & Responsive Multi-Résolutions

Conteneur éditorial maîtrisé : `mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10` (`1280px` max sur 1440px et 1920px+ / 4K).

| Cible | Largeur | Colonnes | Gouttière | Règles clés |
|---|---|---|---|---|
| **Mobile S** | `360px / 375px` | 4 col (flux vertical) | `16px` (`px-4`) | Cibles tactiles ≥ `44×44px`, zéro débordement horizontal, coordonnées Contact en flexbox horizontal permanent. |
| **Mobile L** | `430px` | 4 col | `20px` (`px-5`) | Titres fluides sans coupure disgracieuse, CTA pleins ou côte à côte selon place. |
| **Tablette** | `768px` (`md`) | 8 col | `24px` (`px-6`) | Passage progressif en 2 colonnes asymétriques, visuels agrandis. |
| **Laptop** | `1024px–1280px` (`lg`/`xl`) | 12 col | `32px–40px` (`px-10`) | Mises en page éditoriales 5/7 et 7/5 complètes, navigation desktop. |
| **Desktop** | `1440px` | 12 col | `40px` | Conteneur `max-w-7xl` centré, marges latérales généreuses. |
| **Écrans larges / 4K** | `1920px+` | 12 col | `40px` | Contenu verrouillé à `max-w-7xl`, seuls les visuels plein cadre (Hero, fonds de section) s'étendent en `w-full`. |

---

## 6. Vérification Visuelle (Playwright / Browser)

Lors du codage des sections après validation :
- Inspection visuelle systématique dans le navigateur aux breakpoints **`360×800`**, **`375×812`**, **`430×932`**, **`768×1024`**, **`1280×800`**, **`1440×900`** et **`1920×1080`**.
- Double vérification en mode **FR (`dir="ltr"`)** et **AR (`dir="rtl"`)** pour garantir zéro chevauchement, zéro scroll horizontal et contrastes parfaits.
