// TransportBar — fixed top chrome
// logo · transport controls · scrubber · volume · login

function TransportBar({ playing, onTogglePlay, track }) {
  return (
    <header className="am-transport">
      <div className="am-transport__left">
        <div className="am-transport__brand">
          <AppleMark size={20} />
          <span>Music</span>
        </div>
      </div>
      <div className="am-transport__controls">
        <button className="am-iconbtn" title="셔플"><Icon name="shuffle" size={16} /></button>
        <button className="am-iconbtn"><BackwardFill size={17} /></button>
        <button className="am-iconbtn am-iconbtn--lg" onClick={onTogglePlay}>
          {playing ? <PauseFill size={22} /> : <PlayFill size={22} />}
        </button>
        <button className="am-iconbtn"><ForwardFill size={17} /></button>
        <button className="am-iconbtn"><Icon name="repeat" size={16} /></button>
      </div>
      <div className="am-scrubber">
        {track ? (
          <div className="am-scrubber__now">
            <img src={track.art} className="am-scrubber__art"/>
            <div className="am-scrubber__meta">
              <div className="am-scrubber__title">{track.title}</div>
              <div className="am-scrubber__artist">{track.artist} — {track.album}</div>
            </div>
            <AppleMark size={14} color="#9A9A9A" />
          </div>
        ) : (
          <div className="am-scrubber__empty">
            <AppleMark size={14} color="#9A9A9A" />
            <span>재생 중인 항목이 없습니다</span>
          </div>
        )}
        <div className="am-scrubber__bar">
          <div className="am-scrubber__progress" style={{width: track ? '38%' : '0%'}}/>
        </div>
      </div>
      <div className="am-transport__right">
        <button className="am-iconbtn"><Icon name="list" size={16} /></button>
        <div className="am-volume">
          <Icon name="volume" size={15} />
          <div className="am-volume__bar"><div className="am-volume__fill" style={{width:'70%'}}/></div>
        </div>
        <button className="am-btn am-btn--primary am-transport__login">로그인</button>
      </div>
    </header>
  );
}

window.TransportBar = TransportBar;
