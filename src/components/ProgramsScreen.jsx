import { Crown, Search, Star, X } from 'lucide-react';

const CATEGORIES = ['All', 'Business', 'Social', 'Dining'];

const CARD_VARIANTS = [
  'explore-mini-card--blush',
  'explore-mini-card--espresso',
  'explore-mini-card--butter',
  'explore-mini-card--coral',
];

export function ProgramsScreen({
  programs,
  selectedCategory,
  onSelectCategory,
  searchOpen,
  searchQuery,
  onSearchQueryChange,
  onCloseSearch,
  onSelectProgram,
}) {
  const filtered = programs.filter((p) => {
    const matchesCat =
      selectedCategory === 'All' || p.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const featured = filtered[0];
  const gridItems =
    filtered.length > 1
      ? filtered.slice(1).map((p, idx) => ({
          id: p.id,
          kicker: p.category === 'Business' ? 'WORKSHOP' : 'COURSE',
          title: p.title,
          meta: `${p.modules?.length || 2} lessons`,
          rating: idx % 2 === 0 ? '4.9' : '4.8',
          image: p.image,
        }))
      : [];

  return (
    <div className="page-body">
      {searchOpen && (
        <div className="search-box">
          <Search size={16} color="#5f6878" />
          <input
            type="text"
            placeholder="Search etiquette programs..."
            value={searchQuery}
            onChange={(e) => onSearchQueryChange(e.target.value)}
            autoFocus
          />
          {searchQuery && (
            <button
              type="button"
              className="header-btn"
              style={{ width: 24, height: 24 }}
              onClick={() => onSearchQueryChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
          <button
            type="button"
            className="text-link"
            style={{ fontSize: 11.5 }}
            onClick={onCloseSearch}
          >
            Done
          </button>
        </div>
      )}

      <div className="filter-row">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div
          className="program-card"
          style={{ justifyContent: 'center', padding: 24 }}
        >
          <p className="program-card-desc">
            No programs matched &ldquo;{searchQuery}&rdquo;.
          </p>
        </div>
      ) : (
        <>
          {featured && (
            <button
              type="button"
              className="explore-featured-banner"
              onClick={() => onSelectProgram(featured.id)}
            >
              <div className="explore-banner-circle" />
              <img
                src={featured.heroImage}
                alt={featured.title}
                className="explore-banner-img"
              />
              <div className="explore-banner-content">
                <div className="explore-kicker">BEST OF THE WEEK</div>
                <h2 className="explore-banner-title">{featured.title}</h2>
                <p className="explore-banner-sub">{featured.shortDesc}</p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#1c1614',
                  }}
                >
                  <span>by Ms. Tee</span>
                  <span className="explore-pro-pill">
                    <Crown size={11} />
                    <span>PRO</span>
                  </span>
                </div>
              </div>
            </button>
          )}

          {gridItems.length > 0 && (
            <div className="explore-bento-grid">
              {gridItems.map((item, idx) => (
                <button
                  key={`${item.title}-${idx}`}
                  type="button"
                  className={`explore-mini-card ${
                    CARD_VARIANTS[idx % CARD_VARIANTS.length]
                  }`}
                  onClick={() => onSelectProgram(item.id)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="explore-mini-img"
                  />
                  <div>
                    <div className="explore-kicker">{item.kicker}</div>
                    <h3 className="explore-mini-title">{item.title}</h3>
                  </div>
                  <div className="explore-mini-meta">
                    <span>{item.meta}</span>
                    <span>&bull;</span>
                    <Star size={11} fill="#eab308" color="#eab308" />
                    <span>{item.rating}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
