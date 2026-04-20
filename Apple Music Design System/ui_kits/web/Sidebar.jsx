// Sidebar — left nav for Apple Music web.
// Sections: search, primary nav (Home / New / Radio), user (Library)

function Sidebar({ current = 'new', onNavigate }) {
  const items = [
    { id: 'home',    label: '홈',        icon: 'home' },
    { id: 'new',     label: '새로운 음악', icon: 'grid' },
    { id: 'radio',   label: '라디오',    icon: 'radio', accent: true },
  ];
  const libraryItems = [
    { id: 'recent', label: '최근 추가 항목' },
    { id: 'artists', label: '아티스트' },
    { id: 'albums', label: '앨범' },
    { id: 'songs',  label: '곡' },
  ];
  return (
    <aside className="am-sidebar">
      <div className="am-sidebar__brand">
        <AppleMark size={18} />
        <span>Music</span>
      </div>
      <div className="am-sidebar__search">
        <Icon name="search" size={13} />
        <input placeholder="검색" />
      </div>
      <nav className="am-sidebar__nav">
        {items.map(it => (
          <button
            key={it.id}
            className={`am-sidebar__item ${current === it.id ? 'is-active' : ''} ${it.accent ? 'is-accent' : ''}`}
            onClick={() => onNavigate && onNavigate(it.id)}>
            <Icon name={it.icon} size={17} />
            <span>{it.label}</span>
          </button>
        ))}
      </nav>
      <div className="am-sidebar__section-title">보관함</div>
      <nav className="am-sidebar__nav">
        {libraryItems.map(it => (
          <button key={it.id} className="am-sidebar__item am-sidebar__item--sub">
            <span>{it.label}</span>
          </button>
        ))}
      </nav>
      <div className="am-sidebar__section-title">플레이리스트</div>
      <nav className="am-sidebar__nav">
        <button className="am-sidebar__item am-sidebar__item--sub"><span>데일리 믹스 1</span></button>
        <button className="am-sidebar__item am-sidebar__item--sub"><span>즐겨찾는 노래</span></button>
        <button className="am-sidebar__item am-sidebar__item--sub"><span>최근 재생 항목</span></button>
      </nav>
    </aside>
  );
}

window.Sidebar = Sidebar;
