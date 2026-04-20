# Apple Music — Web UI Kit

Recreation of the Apple Music web player (music.apple.com). Dark-mode-default, modeled after the reference screenshot.

## Components
- `Icons.jsx` — SVG icon wrappers (Lucide-style substitutes for SF Symbols) + filled transport icons + Apple mark.
- `Sidebar.jsx` — left nav: search + primary nav (Home / New / Radio, with Radio in accent red) + Library + Playlists.
- `TransportBar.jsx` — top chrome: logo, transport controls (shuffle / back / play / fwd / repeat), scrubber with now-playing meta, volume, Login CTA.
- `Tiles.jsx` — `HeroTile` (editorial tile with eyebrow + title + subtitle + protection gradient overlay + hover play button) and `AlbumTile` (square grid tile).
- `TrackList.jsx` — `TrackRow` (40px art + title/artist + red ellipsis), `TrackGrid` (4-column flow), `ShelfHeader`, `UpsellBanner`.
- `web.css` — layout + component styles. Tokens all come from root `colors_and_type.css`.

## Entry point
`index.html` assembles all the above into the "새로운 음악" (New Music) page, mirroring the reference screenshot's layout and content density. Hit play on any track row to see the transport bar populate.
