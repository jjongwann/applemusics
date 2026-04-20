# Apple Music — iOS UI Kit

Native iOS app recreation using the iOS 26 device frame + Apple Music's dark player chrome.

## Components
- `ios-frame.jsx` — iOS device frame, status bar, nav bar, keyboard (from the iOS starter).
- `AMScreens.jsx` — Apple Music-specific surfaces:
  - `AMTabBar` — blurred glass bottom tab: Listen Now / Browse / Radio / Library / Search. Active tab is accent red.
  - `AMMiniPlayer` — the docked now-playing bar that sits above the tab bar. Blurred glass card with album art + title + play/skip.
  - `ListenNowContent` — scrolling editorial feed: hero top-pick + horizontally-scrolling shelves.
  - `ShelfRow`, `MiniAlbum` — shelf primitives.

## Entry point
`index.html` renders the Listen Now screen in a 390×844 iPhone frame in dark mode. Tap any shelf album to see the MiniPlayer populate.

> Note: this kit focuses on the Listen Now tab. Browse / Radio / Library / Search are represented as tab icons but not fully fleshed out — add if needed.
