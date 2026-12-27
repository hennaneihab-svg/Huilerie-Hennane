# Huilerie Hennane — Brand Kit & Espace Branding
**Maison familiale fondée en 1970 · Sabra, Wilaya de Tlemcen, Algérie**  
**Nom arabe officiel :** `معصرة هنان`  
**Signature officielle (AR) :** `زيت زيتون طبيعي... كما صنعه الأجداد`  
**Signature (FR) :** `Moulin traditionnel à Sabra, Tlemcen depuis 1970`  
**Téléphone / WhatsApp :** `043 53 17 32` (`+213 43 53 17 32`)  
**Réseaux sociaux :** `@huilerie_hennane` (Instagram & Facebook)  
**Horaires :** Samedi – Jeudi · 08h00 – 18h00 (Fermé le vendredi)  
**Site web :** `https://hennaneihab-svg.github.io/Huilerie-Hennane/`  
**Google Maps officiel :** `https://share.google/ucyyOxlDXy1H7NOei`

---

## 1. Positionnement & Voix de Marque
- **Territoire** : Maison oléicole familiale transmise sur 3 générations à Sabra (Tlemcen). Extraction mécanique à froid sur meule en pierre et presse hydraulique à scourtins, décantation naturelle en cuve inox.
- **Ton** : Sobre, fier, concret, chaleureux, sans exagération. Vouvoiement constant en français, arabe naturel proche du public algérien (jamais de traduction littérale rigide).
- **Règles anti-slop strictes** :
  - **Zéro emoji / étoile `✨`** sur les affiches, vidéos et titres.
  - **Zéro icône circulaire générique** (gouttes, colis, etc.) dans les en-têtes de cartes ou affiches.
  - **Zéro faux prix inventé** : toujours indiquer le cours du jour sur WhatsApp ou au moulin.
  - **Zéro faux flacon IA** : toujours utiliser les vraies photos des bouteilles/bidons, les vraies images du moulin de Sabra (`IMG_4686.MOV`) ou une photographie botanique d'olivier authentique.

---

## 2. Système Visuel Unifié (Site + Posters + Vidéos)

### Palette Principale
| Rôle | Token | Hex | Usage |
|---|---|---:|---|
| Fond Nuit Olivier | `--color-olive-night` | `#121810` | Fond principal des affiches, vidéos, Hero & Contact |
| Surface Olivier Sombre | `--color-olive-deep` | `#1B2718` | Cartes d'offres, encadrés éditoriaux |
| Encre Lin Ivoire | `--color-linen` | `#F7F4EE` | Titres FR/AR et monogramme `H` (contraste 16,4:1) |
| Sable Doux | `--color-sand` | `#DCD4C4` | Textes secondaires, horaires, légendes |
| Or Huile Lumineux | `--color-gold-light` | `#D8AC52` | Surtitres, filets 1px, formats, filets botaniques |
| Or Pressé CTA | `--color-gold` | `#B88A2E` | Bouton d'action unique WhatsApp (texte `#121810`) |

### Typographie Bilingue
- **Titres Français** : `Fraunces` (SemiBold 600 / Bold 700, `letter-spacing: -0.02em`)
- **Corps & Chiffres Français** : `Plus Jakarta Sans` (400 / 500 / 600 / 700, `tabular-nums`)
- **Titres & Slogan Arabe** : `Amiri` (Bold 700, **`letter-spacing: 0` obligatoire**)
- **Corps Arabe** : `IBM Plex Sans Arabic` (400 / 500 / 600 / 700, **`letter-spacing: 0` obligatoire**)
- **Isolation Bidi** : Numéros (`043 53 17 32`), volumes (`1 L · 5 L`) et `@huilerie_hennane` toujours isolés en `dir="ltr"`.

### Signature Graphique
- **Monogramme `H` aux rameaux d'olivier** : emblème principal en haut des affiches et sur l'outro vidéo.
- **Gravure botanique d'olivier** : dessin fin au trait (`18–26%` d'opacité) dans les zones neutres hors interface sociale.

---

## 3. Les 3 Piliers de Campagne Publicitaire
1. **L'Héritage de Sabra (Depuis 1970)** — Poster Feed 4:5 (`poster-01-heritage-feed.png`) + Vidéo Pub 10 s (`huilerie-hennane-ad-10s.mp4`).
2. **La Récolte en Cours (1 L, 5 L & Gros Volumes 20 L+)** — Poster Story & Statut WhatsApp 9:16 (`poster-02-offres-story.png`).
3. **Le Moulin Réel & Savoir-Faire (Meule en pierre, Presses & Cuves Inox)** — Poster Pub Carré Meta 1:1 (`poster-03-moulin-ad.png`) + Vidéo Pub 12 s (`huilerie-hennane-ad-12s.mp4`).

---

## 4. Architecture du Dossier `branding/`
- `branding/tokens.css` & `branding/tokens.json` — Tokens synchronisés avec le site web.
- `branding/assets/` — Visuels sources haute définition (stills 4K étalonnés du moulin + référence botanique).
- `branding/posters/` — 3 affiches publicitaires prêtes à publier (`PNG` natifs) + sources HTML reproductibles (`src/` + `render-posters.mjs`).
- `branding/videos/` — 2 vidéos publicitaires 1080×1920 étalonnées à partir de `IMG_4686.MOV` (`huilerie-hennane-ad-10s.mp4` et `huilerie-hennane-ad-12s.mp4`) + scripts de montage reproductibles.
