# Apple Music Design System

A brand + UI kit system for recreating Apple Music surfaces — the web player at music.apple.com, and adjacent mobile/desktop experiences. Built to let design agents produce pixel-faithful Apple Music mocks, prototypes, and marketing artifacts using the same visual vocabulary as the real product.

> ⚠️ **Source caveat** — this system was reconstructed from a single reference screenshot of the Apple Music web player (Korean locale, dark mode) plus Apple's publicly documented brand/HIG conventions. There is **no official Apple codebase or Figma file attached.** Colors, spacing, and type scale are eyeballed from pixels and cross-checked against Apple's public design language. Flag anything that feels "off" and we'll tune.

---

## Product context

**Apple Music** (애플뮤직) is Apple's subscription streaming service. Surfaces represented in this system:

- **Apple Music for Web** — `music.apple.com`. Dark-mode-default player app with a left sidebar (Home / New / Radio / Library / Playlists), a top transport bar with scrubber + system search, and a content area that mixes hero editorial tiles, grid shelves, and dense track lists. This is the surface the reference screenshot shows.
- **Apple Music iOS app** — the same content model rendered with native iOS chrome: large-title nav, tab bar, sheet-style Now Playing.

Both share the same editorial voice, typography (SF Pro), iconography (SF Symbols), and the signature **Apple Music pink/red accent** (`#FA2D48` family).

### Reference materials
- `uploads/애플뮤직 예시.jpg` — Apple Music web player, Korean locale, "새로운 음악" (New Music) page, dark mode. Primary source of truth for layout, density, colors.
- Apple Human Interface Guidelines (public) — typography, iconography, motion conventions.
- No Figma file, no codebase. All reconstruction is cosmetic.

---

## Index

Root files:
- `README.md` — this doc (context + content + visual foundations + iconography)
- `SKILL.md` — agent-skill wrapper (cross-compatible with Claude Code agent skills)
- `colors_and_type.css` — design tokens (CSS custom properties) for colors, type, spacing, radii

Folders:
- `assets/` — `apple-music-logo.svg`, `apple-mark.svg`, and 15 generic album-art placeholders (`art-hero-1..3`, `art-01..12`).
- `preview/` — small specimen cards registered as Design System assets: colors (accent / surfaces / text), type (display / body), spacing + radii + shadows, and component cards (buttons, search input, sidebar, transport bar, hero tiles, track rows, upsell banner, logos, icons).
- `ui_kits/web/` — Apple Music for Web recreation. Entry: `ui_kits/web/index.html`. Components: `Sidebar`, `TransportBar`, `HeroTile`/`AlbumTile`, `TrackRow`/`TrackGrid`, `UpsellBanner`, plus `Icons.jsx`.
- `ui_kits/ios/` — Apple Music iOS recreation (Listen Now tab). Entry: `ui_kits/ios/index.html`. Components: `AMTabBar`, `AMMiniPlayer`, `ListenNowContent`, `ShelfRow`/`MiniAlbum` over the iOS 26 device frame.

## CAVEATS (things to help iterate)

- **No official source** — no Figma, no codebase. Reconstructed from one reference screenshot + Apple's public HIG. Colors and sizes are eyeballed; they feel right but aren't pixel-authoritative.
- **Font substitution** — we declare SF Pro Display / SF Pro Text (Apple system fonts); they render natively on Apple devices only. Other platforms fall through to Inter / system sans. If you need print-fidelity SF Pro on non-Apple platforms, attach the font files.
- **Icons** — we draw Lucide-style SVGs inline as a substitute for SF Symbols. The SF Symbols font is licensed and not redistributable. If pixel-exact icons matter, install SF Symbols and swap.
- **Album art** — all artwork in `assets/` is generic gradient placeholders, not real album covers. They carry a vague "dark/moody" vibe matching the reference but are not real artwork.
- **iOS coverage** — only the Listen Now screen is built out. Browse, Radio, Library, Search show in the tab bar but aren't full screens.
- **Korean copy** — several sub-strings in the reference were barely legible at reference resolution. Tile descriptions approximate the visible text; the *style* is right, the *exact wording* may not match production copy.

---

## CONTENT FUNDAMENTALS

Apple Music's voice is **editorial, confident, and unadorned.** It reads like a music magazine, not a tech product.

**Tone**
- Authoritative but warm. Short declarative sentences. No hype words, no exclamation points.
- Editorial shelves are titled like magazine sections: "New Music", "Made for You", "Today's Hits", "Up Next", "Because you listened to…"
- In Korean: same feel — "새로운 음악", "최신곡", "신곡 믹스 앨범", "얼터너티브 플레이리스트". Short nominal phrases, no verbs, no punctuation.

**Casing**
- **Title Case** on English UI labels and shelf titles ("New Music", "Listen Now", "Browse", "Radio").
- **Sentence case** on body copy and album/track descriptions ("Dreaming of a world without end.").
- Artist names and album titles are rendered verbatim — whatever capitalization the artist uses, including all-lowercase or ALL-CAPS ("IVE", "7TH YEAR: A Moment of Stillness in the Thorns - EP", "hanbee", "city time").

**Pronouns / address**
- "You" is used sparingly, in personalized shelves only ("Made for You", "Your Library", "Because You Listened to…"). Most surfaces are third-person editorial.
- Never "we" or "our" — Apple Music never refers to itself in first person in the UI.

**Emoji / symbols**
- **No emoji.** Ever. In any surface.
- Icons only — always from SF Symbols. The Apple logo  () appears in the wordmark and occasionally as a brand mark inside tiles ("Apple Music K-Pop").
- Special chars: bullet `•` as a separator ("E • 3:42 • 2024"), en-dash in ranges, smart quotes always.

**Examples from the reference**
- Shelf title: `새로운 음악` / `New Music`
- Tile eyebrow (tiny caps above title): `최신 라디오 에피소드` / `Latest Radio Episode`, `신곡 믹스 앨범` / `New Mix Album`, `얼터너티브 플레이리스트` / `Alternative Playlist`
- Tile title: `IVE`, `7TH YEAR: A Moment of Stillness in the Thorns - EP`, `KPOPWRLD`
- Tile subtitle: `두포로우바이아우게디더`, `Apple Music K-Pop`
- Tile description: `드림을 이끄는 걸그룹 아이브의 드리머…` — always one compact line, plain-text, no emoji
- CTA: `무료 체험`, `로그인` — Title Case, two words max
- Upsell banner: `1개월 동안 1억 곡 이상을 무료로 감상하세요.` — one flat sentence, no marketing exclamations
- Fine print: `보유 중인 모든 기기에서 음악을 광고 없이…` — small gray legal, sentence case

**Vibe**: calm, premium, magazine-like. The UI never shouts. When something is promoted it's through **size and imagery**, never color-coded urgency or exclamation points.

---

## VISUAL FOUNDATIONS

### Color

Apple Music defaults to **deep-gray dark mode** (not pure black, not navy). The only saturated color is the Apple Music red/pink accent. Everything else is neutrals.

- **Surface** — `#1E1E1E` app background, `#2A2A2A` secondary (track row hover), `#000` transport bar + sidebar bar behind chrome.
- **Text** — `#FFFFFF` primary, `#D1D1D1` secondary, `#9A9A9A` tertiary (shelf eyebrows, metadata). No pure-black text anywhere in dark mode.
- **Accent — Apple Music Pink/Red** — `#FA2D48` (primary button, "로그인"/"Sign In"), `#FC3158` hover. Used sparingly: one or two hits per viewport max. Used for the Radio icon and for the `무료 체험` (Free Trial) CTA.
- **Dividers** — `#2E2E2E`, 1px, very low contrast. Most sections are separated by whitespace, not rules.

Light mode exists (per Apple HIG) but the web player defaults to dark and the reference is dark — this system is dark-first.

### Typography

- **Face**: **SF Pro Display** (headings ≥20px) and **SF Pro Text** (body) — Apple's system font. Korean falls through to **SF Pro KR** / **Apple SD Gothic Neo**.
- **Fallback if SF Pro unavailable**: `-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`. Google Fonts substitute: **Inter** is closest for Latin; no clean Korean equivalent — we use the local system stack.
- **Scale** (reverse-engineered from the screenshot):
  - `32/36` bold — Page H1 ("새로운 음악")
  - `22/26` semibold — Tile title ("KPOPWRLD")
  - `16/22` regular — Track title, tile subtitle
  - `13/16` regular — Metadata, artist name, fine print
  - `11/14` medium, uppercase, tracked +40 — Shelf eyebrow ("최신 라디오 에피소드")
- **Weights used**: 400 regular, 500 medium, 600 semibold, 700 bold. No 300/light.
- **Tracking**: default for body; **+0.04em** on the small uppercase eyebrows; **-0.01em** on the big page H1.

### Spacing & grid

- **4px base**. Every gap, padding, and radius is a 4 multiple.
- Page padding: 32px horizontal, 24px vertical.
- Shelf gutter: 24px between tiles, 40px between shelves.
- Sidebar width: 200px fixed.
- Transport bar: 72px tall, full-width, pinned top.

### Radius

- Albums & tiles: `6px` (consistent across hero and thumb sizes — Apple does NOT use heavy rounding on album art).
- Buttons: `6px` (rect) for utility, `pill` for pill-shaped CTA (`로그인`).
- Modals/sheets: `12px` (web), `14px` (iOS sheet top corners).
- The signature **very-slight** rounding is a hallmark — never use 12px+ on album art.

### Shadows & elevation

Dark mode uses **almost no shadow.** Depth is built from surface color contrast, not drop shadow. Exceptions:
- Now Playing artwork: `0 20px 40px rgba(0,0,0,0.4)`
- Hover on a tile in light mode: `0 4px 12px rgba(0,0,0,0.08)`
- Otherwise: no shadows. A card is darker or lighter than its parent, that's it.

### Borders

- Most surfaces have no border. When used, `1px solid rgba(255,255,255,0.08)` in dark mode.
- Transport bar has a subtle `1px solid #000` bottom edge.

### Backgrounds & imagery

- **Album art is the hero.** Hero tiles are large album/editorial images with a **"protection gradient"** — a dark-to-transparent overlay at the bottom of the image so white text remains legible over bright artwork (visible on the IVE tile).
- Gradient spec: `linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 60%)`.
- **No hand-drawn illustrations, no emoji, no patterns.** Backgrounds are either flat neutral or the album art itself.
- Full-bleed album takeover pages do exist (artist pages) but use the dominant album color desaturated ~30% as their background tint.

### Motion

- **Fade + slide**, never bounce. Apple easing: `cubic-bezier(0.25, 0.1, 0.25, 1)` default, `cubic-bezier(0.4, 0, 0.2, 1)` for enters.
- Durations: 200ms for hover/press, 350ms for sheet transitions, 500ms for page transitions.
- Scrolling is inertial with a soft overscroll bounce (native). No custom scroll hijacking.

### Hover / press states

- **Hover**: text `opacity: 0.7`; on tiles, a play button fades in over the artwork; on track rows, background shifts to `#2A2A2A`.
- **Press**: primary button darkens by ~10% (`#FA2D48` → `#D82540`). No shrink animation on web. iOS uses a subtle 0.96 scale.

### Transparency & blur

- The top transport bar uses `backdrop-filter: blur(40px) saturate(180%)` with a `rgba(20,20,20,0.72)` tint when content scrolls beneath — Apple's signature **liquid glass** chrome. Used consistently on any surface with content beneath it (tab bar on iOS, now-playing sheet chrome).
- Sidebar is fully opaque (`#000`).

### Cards

- No shadow, no border, no background fill in most cases — a card is just an image + caption block.
- Shelf-row album tiles: 180×180 (large) or 80×80 (inline) with 12px caption block below. Caption: title (16/22 regular, white) then artist (13/16 regular, `#9A9A9A`).
- Hero tiles (top of page): taller aspect (roughly 4:3), 16:9 acceptable for editorial, with eyebrow + title + subtitle stacked above the image.

### Layout rules

- Transport bar is **fixed top**, sidebar is **fixed left**, content scrolls in the remaining pane.
- Nothing overlaps content except the bottom upsell banner (when the user isn't logged in) — full-width, 56px tall, black with red CTA on the right.
- Grid is fluid: shelves reflow to show 3/4/5/6 tiles per row depending on viewport; never fewer than 2.

---

## ICONOGRAPHY

Apple Music uses **SF Symbols** exclusively — Apple's built-in, variable-weight, variable-fill icon system. Icons in the reference screenshot:

- Sidebar: `house` (Home), `square.grid.2x2` (New), `dot.radiowaves.left.and.right` (Radio — rendered in accent red `#FA2D48`), `music.note.list` (Library)
- Transport: `backward.fill`, `play.fill`/`pause.fill`, `forward.fill`, `shuffle`, `repeat`
- Search: `magnifyingglass`
- Row actions: `ellipsis` (the three red dots on hover — note these are the Apple Music **accent red**, not neutral)
- Other: `speaker.wave.2.fill`, `list.bullet`, `airplayaudio`
- Brand: the Apple logo  (U+F8FF, San Francisco private-use glyph) in the wordmark "Music"

**Format**: SF Symbols are a macOS/iOS font. On the web, Apple Music appears to use SVG exports with matching metrics.

**Since we don't have the SF Symbols font licensed for redistribution**, this system substitutes **Lucide** (https://unpkg.com/lucide@latest) — the closest free SVG icon set in stroke weight, rounding, and grid size. Flagged icons to hand-swap when SF Symbols become available. The accent color (red for Radio, red for row-action ellipsis) is preserved.

**No emoji.** **No unicode glyph icons** (☰, ♪, etc). Only proper icon components.

**Logos**: the Apple Music wordmark (Apple logo + "Music" in SF Pro Display Semibold) is the primary brand mark. Reproduced in `assets/apple-music-logo.svg`. The standalone Apple logo appears in the transport bar center as a "listen anywhere" brand mark.
