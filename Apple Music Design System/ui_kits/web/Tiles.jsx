// HeroTile — editorial tile with eyebrow + title + subtitle + art + description overlay
// and the protection gradient at the bottom of the artwork.

function HeroTile({ eyebrow, title, subtitle, art, description, variant }) {
  return (
    <article className="am-hero-tile">
      <div className="am-hero-tile__header">
        <div className="am-eyebrow">{eyebrow}</div>
        <h3 className="am-hero-tile__title">{title}</h3>
        <div className="am-hero-tile__sub">{subtitle}</div>
      </div>
      <div className="am-hero-tile__art">
        <img src={art} alt="" className="am-hero-tile__img"/>
        <div className="am-hero-tile__overlay"/>
        {variant === 'wordmark' && (
          <div className="am-hero-tile__wordmark">{title}</div>
        )}
        {description && <div className="am-hero-tile__desc">{description}</div>}
        <button className="am-hero-tile__play" aria-label="Play">
          <PlayFill size={20}/>
        </button>
      </div>
    </article>
  );
}

// Shelf — horizontal row of HeroTiles with a section title
function HeroShelf({ children }) {
  return <div className="am-hero-shelf">{children}</div>;
}

// Small square tile for album grids
function AlbumTile({ art, title, artist }) {
  return (
    <article className="am-album-tile">
      <div className="am-album-tile__art">
        <img src={art} alt="" />
        <button className="am-album-tile__play" aria-label="Play"><PlayFill size={18}/></button>
      </div>
      <div className="am-album-tile__title">{title}</div>
      <div className="am-album-tile__artist">{artist}</div>
    </article>
  );
}

Object.assign(window, { HeroTile, HeroShelf, AlbumTile });
