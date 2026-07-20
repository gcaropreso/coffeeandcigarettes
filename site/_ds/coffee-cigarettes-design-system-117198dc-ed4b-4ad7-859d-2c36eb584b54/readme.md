# coffee & cigarettes collective — Design System

The brand and website design system for **coffee & cigarettes** — an
international theatre company co-founded by **Gabriel Caropreso** (São Paulo,
Brazil) and **Maro Lesioti** (Athens, Greece). The company makes spontaneous
theatre exploring intimacy, absence and contemporary forms of connection, tours
internationally, and offers workshops in theatrical improvisation.

Born from an artistic encounter at the Irreverente Festival in Lisbon, the
company works **bi-continentally** — parallel rehearsals in Athens and São
Paulo, shared authorship, and a practice that treats distance not as an obstacle
but as material.

- **Positioning** — *"coffee & cigarettes: spontaneous theatre made with truth,
  will and sweat."*
- **Archetype** — Creator with an Outlaw soul.
- **Keywords** — spontaneity · truth · will · urgency · tenderness · *sazón*.
- **Tone** — "a melancholy in its gaze, hidden behind the most beautiful smile…
  tough, but never losing tenderness." Engages politically without fear; laughs
  at its own insignificance.

> **Two modes (institutional vs. show).**
> **Institutional mode** — everything that is *not* a specific production
> (workshops, touring announcements, company press kit, Instagram, the website).
> The coffee & cigarettes logo is the protagonist and the full visual system is
> visible. **The website is institutional mode.**
> **Show mode** — a specific production carries its *own* identity (title, image,
> palette, type); the brand only signs the bottom-left, small, always in the
> same place. Show pages live inside the site, but the company identity stays
> primary.

## Sources

- **Brand manual** — `uploads/coffee&cigarettes_brand_manual.pdf` (12 pp, read
  and encoded into this system). Earlier `.af` (Affinity) upload could not be
  parsed; the PDF superseded it.
- **Logos** — wordmark (horizontal + vertical) and the `&` pictorial mark across
  the approved colourways, in `assets/logos/`.
- **Stain textures** — 18 coffee-ring SVGs (6 shapes × dark/light/mid), in
  `assets/textures/`.
- **Real contact** — `eagerlywaiting.gb@gmail.com` · Instagram `@eagerly.waiting`.

---

## THE NAME & THE LOGO

- **The name is always written in full, lowercase — `coffee & cigarettes`.
  Never `C&C`.** Two banal objects; the vernacular poetry of the everyday. The
  Jim Jarmusch reference is intentional. They stand for what the founders share
  *and* for distance — contemplation, conversation held in silence.
- **The wordmark** is gestural, handwritten, vernacular — always lowercase.
- **The `&` is the heart of the mark**: customised from *Elegant Typewriter*.
  **The lower circle is a coffee stain; the upper stroke is smoke.** The same
  organic black circle is the field of the symbol.
- **The `&` stain is the accent point of the whole system. When colour enters
  the logo, it lands there — and nowhere else.** (Hence the `…XblueXocre…` logo
  variants only tint the circle.)
- **Three lockups:** horizontal (press kits, signatures, banners), vertical
  (square/vertical formats, Instagram), and minimum — the `&`-with-stain alone,
  reserved for when recognition is high (not standard yet).
- **What not to do:** don't stretch, rotate, recolour the type, or abbreviate to
  C&C; choose colours appropriate to the background; "don't be an asshole."

---

## CONTENT FUNDAMENTALS

- **Voice — first person plural, quiet and direct.** "We make spontaneous
  theatre." Never marketing-bright. Speaks as two people, not an institution.
- **The brand name is lowercase** in running text — `coffee & cigarettes`.
- **Headlines are uppercase and physical** — Fira Sans Black, the weight of a
  political poster. Short, blunt: `SHOWS`, `THE DISTANCE BETWEEN US`.
- **Body is literary** — Literata, full sentences, comfortable with the abstract
  ("absence", "the forms of connection that survive it"). Em-dashes welcome.
- **Taglines, captions and pull-quotes are italic** Literata, often lowercase.
- **Labels are structural** — uppercase Fira Sans, open tracking, joined by a
  middot ` · ` (`TOURING · 2026`).
- **Bilingual by nature** — Portuguese and Greek sit alongside English; both
  Fira Sans and Literata carry Greek natively.
- **No emoji, no exclamation marks, no icons standing in for words.** WhatsApp,
  Instagram, email are written out.

---

## VISUAL FOUNDATIONS

The feeling: **political poster meets vernacular photography meets contemporary
theatre.** References — *Terra em Transe* (Glauber Rocha, 1967), Jim Jarmusch,
Greek Weird Wave.

### Colour (`tokens/colors.css`)
Bilingual names kept from the manual.

**Base — always present**
| Token | Value | Name |
|---|---|---|
| `--cc-black` | `#1A1714` | Madrugada / Χαράματα (warm black) |
| `--cc-paper` | `#EDE8DF` | Bege Papel / Μπεζ Χαρτί (aged paper) |
| `--cc-gray` | `#7A7570` | Cinza Fumaça / Γκρι Καπνός (smoke gray) |

**Accents — one at a time, intentional, never decorative**
| Token | Value | Name |
|---|---|---|
| `--cc-moss` | `#4A5E42` | Verde Musgo / Πράσινο Βρύο (moss) |
| `--cc-ocre` | `#B8935A` | Ocre Vernacular / Ώχρα Λαϊκή (ochre) |
| `--cc-blue` | `#5C7A8C` | Azul Nevoeiro / Μπλε Ομίχλη (fog blue) — the divider |

**Coffee-stain tones — graphic elements only** (not general UI fills)
`--cc-stain-milk #C8A882` · `--cc-stain-ground #8B5E3C` · `--cc-stain-dark #3D1F0D`.

No gradients, ever. Accent colour appears as a single signal — the `&` stain, the
divider line — never as decoration.

### Type (`tokens/typography.css`)
Two families, both on Google Fonts, both with Greek.
- **H1** — Fira Sans **Black** (900), large, **normal tracking**, UPPERCASE.
- **H2** — Fira Sans **ExtraBold** (800), medium, UPPERCASE.
- **H3** — Fira Sans **Bold** (700), medium — **mixed case** (the one heading not
  set in caps).
- **Body** — Literata 400, line-height 1.6.
- **Caption** — Literata *italic*, Cinza Fumaça.
- **Technical labels** — Fira Sans Regular, small, open tracking, UPPERCASE.

### Textures — three families, **never all three together** (`assets/textures/`)
1. **Coffee stain** — the ring a cup leaves on paper; circular, organic,
   imperfect. Already codified in the `&`. *"The trace, not the object."* Used as
   a sparse graphic gesture via the `Stain` component.
2. **Photographic grain** — 35mm film noise; overlay in digital, paper choice in
   print. Intensity may vary. (`Figure` carries the grayscale/grain look.)
3. **Handwriting** — words written directly onto image or background, as a scenic
   element — connects graphics to the company's performance language.

### Imagery
- **Images always bleed to the edges** — no contained boxes, no padding.
- Photography is **black & white**, grainy, vernacular — an image worn by time.
- `Figure` enforces grayscale + slight contrast and shows a grain placeholder
  until real photos land.

### Layout / grid
- **Base unit 8px digital / 5mm print.** All spacing in multiples.
- **The image does not respect the grid — it bleeds to the edge.**
- **The title crosses the cut line** — it never sits comfortably within a zone.
  The horizontal cut is at **65%** of height (posters, press, 4:5) / 50% for 9:16
  video.
- **The logo lives bottom-left in every format, without exception** — except the
  home hero, the one deliberate centred statement.
- Mobile is a single column with the **same** type hierarchy and colour system.

### Corners, borders, shadows, motion
- **Radius always 0.** No rounded corners anywhere.
- **No shadows, no elevation.** Separation via flat colour fields and **hairline
  1px rules**; the only accent rule is the **2px fog-blue divider**.
- **Cards are not boxes** — a full-bleed photo plus an overlapping title; no
  border, no shadow, no container.
- **Motion is restrained** — short opacity/colour transitions (~0.2s). No
  bounces, no parallax, no infinite loops. Honour `prefers-reduced-motion`.
- **No transparency/blur effects** — the aesthetic is opaque, printed, physical.

---

## ICONOGRAPHY

**This brand is deliberately icon-free.** Meaning is carried by type, photography,
the logo and the coffee-stain texture — not an icon set.

- **No icon font, no icon library, no SVG icon sprite. No emoji.** None is used;
  none should be added.
- The only recurring glyphs are **typographic**: the arrow `→`/`←` on text links
  and the middot ` · ` in labels — both from the live webfonts.
- **The pictorial mark** — the `&` whose lower circle is a coffee stain and upper
  stroke is smoke (`assets/logos/mark-*.svg`) — is a logo element, not functional
  iconography. Available in black / beige / blue / ocre / gray.
- **The coffee-stain rings** (`assets/textures/`) are a texture/graphic element,
  used sparsely via `Stain` — never as bullets or UI icons.

---

## INDEX

- **`styles.css`** — global entry point (consumers link this). `@import`s only.
- **`tokens/`** — `fonts.css` (Google Fonts), `colors.css`, `typography.css`,
  `spacing.css`, `base.css` (reset + element defaults & helper classes).
- **`assets/logos/`** — wordmark + pictorial-mark SVGs, all colourways.
- **`assets/textures/`** — 18 coffee-stain rings (6 shapes × dark/light/mid).
- **`guidelines/`** — foundation specimen cards (Colors, Type, Spacing, Brand,
  Textures) shown in the Design System tab.
- **`components/`** — reusable primitives:
  - `core/` — **Button**, **TextLink**, **Label**, **Divider**
  - `brand/` — **LogoSignature**
  - `texture/` — **Stain**
  - `media/` — **Figure**, **ShowCard**
  - `patterns/` — **ContactBlock**, **PressItem**
- **`ui_kits/website/`** — the six-page institutional website (interactive).
- **`SKILL.md`** — Agent-Skill manifest for downloaded / Claude Code use.

Components are reachable at runtime via
`window.CoffeeCigarettesDesignSystem_117198`.

### Caveats / asks
- **Fira Sans** and **Literata** load from **Google Fonts** (both are Google
  families with Greek, as the manual specifies — no substitution). For licensed
  desktop/print cuts, supply binaries and add local `@font-face` rules.
- **WhatsApp numbers are placeholders.** The real shared contact
  (`eagerlywaiting.gb@gmail.com`, `@eagerly.waiting`) is wired in. **Real
  WhatsApp numbers are now in** (São Paulo +55 11 99114 9592, Athens
  +30 698 707 0334).
- **Photography** — **eagerly waiting** (São Paulo, 2024) now ships with real B&W
  production stills (`assets/photos/`), wired into Home + Shows. Other shows are
  still placeholdered — pass real stills via `src`.
