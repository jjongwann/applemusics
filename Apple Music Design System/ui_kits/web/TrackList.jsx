// TrackRow — compact row for latest songs grid.
// Art 40px + title/artist + trailing red ellipsis action.

function TrackRow({ art, title, artist, active, onPlay }) {
  return (
    <div className={`am-track-row ${active ? 'is-active' : ''}`} onClick={onPlay}>
      <div className="am-track-row__art">
        <img src={art} alt=""/>
        <div className="am-track-row__play"><PlayFill size={14}/></div>
      </div>
      <div className="am-track-row__meta">
        <div className="am-track-row__title">{title}</div>
        <div className="am-track-row__artist">{artist}</div>
      </div>
      <button className="am-track-row__more" aria-label="더 보기">
        <svg width="16" height="4" viewBox="0 0 16 4" fill="currentColor">
          <circle cx="2"  cy="2" r="1.6"/>
          <circle cx="8"  cy="2" r="1.6"/>
          <circle cx="14" cy="2" r="1.6"/>
        </svg>
      </button>
    </div>
  );
}

// Grid of track rows — 4 columns on wide, reflows
function TrackGrid({ tracks, onPlay }) {
  return (
    <div className="am-track-grid">
      {tracks.map(t => (
        <TrackRow key={t.id} {...t} onPlay={() => onPlay && onPlay(t)} />
      ))}
    </div>
  );
}

// Shelf section header: title + optional chevron
function ShelfHeader({ title, onSeeAll }) {
  return (
    <div className="am-shelf-header">
      <h2 className="am-shelf-header__title">{title}</h2>
      {onSeeAll && <button className="am-shelf-header__more" onClick={onSeeAll}><Icon name="chevronRight" size={14}/></button>}
    </div>
  );
}

// Upsell banner — bottom-pinned
function UpsellBanner() {
  return (
    <div className="am-upsell">
      <div className="am-upsell__text">
        <b>1개월 동안 1억 곡 이상을 무료로 감상하세요.</b>
        <span>보유 중인 모든 기기에서 음악을 광고 없이 선택한 음질로 감상할 수 있습니다. 1개월 이용 후 월 ₩9,900의 요금이 청구됩니다.</span>
      </div>
      <button className="am-btn am-btn--primary">무료 체험</button>
    </div>
  );
}

Object.assign(window, { TrackRow, TrackGrid, ShelfHeader, UpsellBanner });
