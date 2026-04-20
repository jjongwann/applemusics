// Apple Music iOS — screens and components
// Loaded AFTER ios-frame.jsx which provides IOSDevice, IOSStatusBar, etc.

// ───── Tab bar ─────
function AMTabBar({ current, onChange }) {
  const tabs = [
    { id:'listen', label:'듣기 중',     path:<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/> },
    { id:'browse', label:'탐색',        path:<><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></> },
    { id:'radio',  label:'라디오',      path:<><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.2 19.1 19.1"/></> },
    { id:'library',label:'보관함',      path:<><path d="M3 3v18h18"/><path d="M7 17V9"/><path d="M12 17v-5"/><path d="M17 17v-3"/></> },
    { id:'search', label:'검색',        path:<><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></> },
  ];
  return (
    <div style={{
      position:'absolute',left:0,right:0,bottom:0,zIndex:30,
      paddingBottom:26,paddingTop:8,
      background:'rgba(20,20,20,0.72)',
      backdropFilter:'blur(30px) saturate(180%)',
      WebkitBackdropFilter:'blur(30px) saturate(180%)',
      borderTop:'0.5px solid rgba(255,255,255,0.08)',
      display:'flex',justifyContent:'space-around',
    }}>
      {tabs.map(t => {
        const active = current === t.id;
        const c = active ? '#FA2D48' : 'rgba(235,235,245,0.55)';
        return (
          <button key={t.id} onClick={() => onChange(t.id)}
            style={{background:'transparent',border:0,display:'flex',flexDirection:'column',alignItems:'center',gap:3,padding:'4px 10px',cursor:'pointer'}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{t.path}</svg>
            <span style={{fontSize:10,color:c,fontFamily:'-apple-system, system-ui',fontWeight:500}}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ───── Mini Now-Playing bar (docked above tab bar) ─────
function AMMiniPlayer({ track, playing, onToggle, onExpand }) {
  if (!track) return null;
  return (
    <button onClick={onExpand} style={{
      position:'absolute',left:8,right:8,bottom:83,zIndex:28,
      height:60,borderRadius:14,
      background:'rgba(40,40,40,0.82)',
      backdropFilter:'blur(30px) saturate(180%)',
      WebkitBackdropFilter:'blur(30px) saturate(180%)',
      border:'0.5px solid rgba(255,255,255,0.08)',
      display:'flex',alignItems:'center',gap:10,padding:'0 12px',
      textAlign:'left',cursor:'pointer',color:'#fff',fontFamily:'-apple-system, system-ui',
    }}>
      <img src={track.art} style={{width:42,height:42,borderRadius:4,objectFit:'cover'}}/>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:14,fontWeight:500,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{track.title}</div>
      </div>
      <button onClick={(e) => { e.stopPropagation(); onToggle(); }} style={{background:'transparent',border:0,color:'#fff',padding:6,cursor:'pointer'}}>
        {playing ? <PauseFill size={20}/> : <PlayFill size={20}/>}
      </button>
      <button onClick={(e) => e.stopPropagation()} style={{background:'transparent',border:0,color:'#fff',padding:6,cursor:'pointer'}}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M13 5v14l8-7zM4 5v14l8-7z"/></svg>
      </button>
    </button>
  );
}

// ───── Listen Now (main screen content) ─────
function ListenNowContent({ onPlay }) {
  return (
    <div style={{padding:'0 0 160px',color:'#fff',fontFamily:'-apple-system, system-ui'}}>
      {/* Top pick hero */}
      <div style={{padding:'0 16px 20px'}}>
        <div style={{fontSize:11,fontWeight:500,textTransform:'uppercase',letterSpacing:'0.04em',color:'rgba(235,235,245,0.55)',marginBottom:6}}>오늘의 추천</div>
        <div style={{position:'relative',aspectRatio:'1',borderRadius:10,overflow:'hidden'}}>
          <img src="../../assets/art-hero-1.jpg" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
          <div style={{position:'absolute',inset:0,background:'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 55%)'}}/>
          <div style={{position:'absolute',left:16,right:16,bottom:16}}>
            <div style={{fontSize:22,fontWeight:700,letterSpacing:-0.3}}>IVE</div>
            <div style={{fontSize:13,color:'rgba(255,255,255,0.75)'}}>Dreaming of a world without end.</div>
          </div>
        </div>
      </div>

      {/* New Music shelf — horizontally scrolling */}
      <ShelfRow title="새로운 음악" subtitle="이번 주 출시된 곡">
        {[1,2,3,4,5,6].map(n =>
          <MiniAlbum key={n}
            art={`../../assets/art-0${((n-1)%6)+1}.jpg`}
            title={['city time','긴 여름','Voyager','Rock Solid','Born Savage','drop dead'][n-1]}
            artist={['hanbee','YR','Xdinary Heroes','대응','PI AVF','Olivia Rodrigo'][n-1]}
            onPlay={() => onPlay && onPlay({
              title:['city time','긴 여름','Voyager','Rock Solid','Born Savage','drop dead'][n-1],
              art:`../../assets/art-0${((n-1)%6)+1}.jpg`,
            })}
          />
        )}
      </ShelfRow>

      <ShelfRow title="나만을 위한 추천" subtitle="즐겨 듣는 음악에서 추천">
        {[7,8,9,10,11,12].map(n =>
          <MiniAlbum key={n}
            art={`../../assets/art-${String(n).padStart(2,'0')}.jpg`}
            title={['New Mix','Daily Mix 1','Chill Mix','Heavy Rotation','Discovery','Radio Hits'][n-7]}
            artist="Apple Music"
            onPlay={() => onPlay && onPlay({ title:'Daily Mix 1', art:`../../assets/art-${String(n).padStart(2,'0')}.jpg` })}
          />
        )}
      </ShelfRow>
    </div>
  );
}

function ShelfRow({ title, subtitle, children }) {
  return (
    <div style={{marginBottom:28}}>
      <div style={{padding:'0 16px 10px'}}>
        <div style={{fontSize:22,fontWeight:700,letterSpacing:-0.3,color:'#fff'}}>{title}</div>
        {subtitle && <div style={{fontSize:13,color:'rgba(235,235,245,0.55)',marginTop:1}}>{subtitle}</div>}
      </div>
      <div style={{display:'flex',gap:12,padding:'0 16px',overflowX:'auto',scrollbarWidth:'none'}}>
        {children}
      </div>
    </div>
  );
}

function MiniAlbum({ art, title, artist, onPlay }) {
  return (
    <button onClick={onPlay} style={{background:'transparent',border:0,padding:0,cursor:'pointer',flex:'0 0 150px',textAlign:'left',fontFamily:'inherit'}}>
      <img src={art} style={{width:150,height:150,borderRadius:6,objectFit:'cover',display:'block'}}/>
      <div style={{fontSize:13,color:'#fff',marginTop:8,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{title}</div>
      <div style={{fontSize:12,color:'rgba(235,235,245,0.55)',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{artist}</div>
    </button>
  );
}

Object.assign(window, { AMTabBar, AMMiniPlayer, ListenNowContent, ShelfRow, MiniAlbum });
