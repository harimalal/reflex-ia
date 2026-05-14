// VARIATION A — Continuité éditoriale (style article-rapport)
// Reprend les codes du comparatif : tags pastel, lignes fines, type sobre.
// Direction "rapport magazine clair, dense mais aéré".

const styleA = {
  root: {
    width: '100%',
    minHeight: '100%',
    background: '#fff',
    color: '#1a1a1a',
    fontFamily: "'Inter', -apple-system, sans-serif",
    padding: '32px 48px 60px',
  },
};

function VariationA() {
  const [activeCat, setActiveCat] = React.useState('all');
  const filtered = activeCat === 'all'
    ? window.ARTICLES
    : window.ARTICLES.filter(a => a.cat === activeCat);

  return (
    <div style={styleA.root}>
      <NavA />
      <HeroA />
      <CategoriesA active={activeCat} onChange={setActiveCat} />
      <ArticlesGridA articles={filtered} />
      <NewsletterA />
      <FooterA />
    </div>
  );
}

/* ───── NAV ───── */
function NavA() {
  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '4px 0 32px', borderBottom: '1px solid #eeeeeb', marginBottom: 36,
    }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', color: '#111' }}>
          REFLEX<span style={{ color: '#E84393' }}>·</span>IA
        </span>
      </div>
      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        {['Comparatifs', 'Tutoriels', 'Avis', 'Recommandations', 'Newsletter'].map(l => (
          <a key={l} href="#" style={{
            fontSize: 13, color: '#444', textDecoration: 'none', fontWeight: 500,
          }}>{l}</a>
        ))}
        <button style={{
          background: '#111', color: '#fff', border: 'none', borderRadius: 20,
          padding: '8px 16px', fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
        }}>S'abonner →</button>
      </div>
    </nav>
  );
}

/* ───── HERO ───── */
function HeroA() {
  return (
    <header style={{ marginBottom: 50, display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 44, alignItems: 'center' }}>
      <div>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 11,
          background: '#f4f4f2', border: '1px solid #e8e8e5', padding: '5px 11px',
          borderRadius: 20, color: '#444', marginBottom: 22,
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%', background: '#00B388',
            boxShadow: '0 0 0 3px rgba(0,179,136,.15)',
          }}></span>
          Mis à jour chaque semaine · 110+ outils testés
        </div>
        <h1 style={{
          fontSize: 58, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.035em',
          margin: '0 0 22px', color: '#111', textWrap: 'balance',
        }}>
          Des outils et systèmes IA<br/>
          <span style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontStyle: 'italic', color: '#6C5CE7' }}>pour tout le monde</span>
        </h1>
        <p style={{
          fontSize: 16, lineHeight: 1.55, color: '#555', maxWidth: 600, margin: '0 0 28px',
          textWrap: 'pretty',
        }}>
          <strong style={{ color: '#111', fontSize: 18, display: 'block', marginBottom: 10 }}>Trouves la bonne solution IA pour ton quotidien</strong>
          Reflex IA analyse, évalue, compare et décortique tous les outils IA.<br/>
          Comparatifs, tutoriels, cas d'usages, analyses et recommandations.
        </p>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap' }}>
          <button style={{
            background: '#111', color: '#fff', border: 'none', borderRadius: 999,
            padding: '13px 22px', fontSize: 14, fontWeight: 600, cursor: 'pointer',
          }}>Voir le dernier comparatif →</button>
          <button style={{
            background: '#fff', color: '#111', border: '1.5px solid #111', borderRadius: 999,
            padding: '13px 22px', fontSize: 14, fontWeight: 600, cursor: 'pointer',
          }}>Recevoir la newsletter</button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: '#888', marginTop: 18 }}>
          <span style={{ display: 'flex' }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{
                width: 24, height: 24, borderRadius: '50%',
                background: ['#6C5CE7','#E84393','#FF6B35','#00B388'][i],
                border: '2px solid #fff', marginLeft: i ? -8 : 0,
              }}></div>
            ))}
          </span>
          <span><strong style={{ color: '#111' }}>4 200+</strong> abonnés à la newsletter</span>
        </div>
      </div>
      <HeroIllustrationA />
    </header>
  );
}

function HeroIllustrationA() {
  const tools = [
    { rank: 1, name: 'Canva', score: 18, color: '#00C4CC', medal: '#FFC107', medalText: '#5c3c00' },
    { rank: 2, name: 'Gamma', score: 16, color: '#6C3BEA', medal: '#FFC107', medalText: '#5c3c00' },
    { rank: 3, name: 'Visme', score: 15, color: '#4D61FC', medal: '#4CAF50', medalText: '#fff' },
    { rank: 4, name: 'RelayThat', score: 13, color: '#2563EB', medal: '#90CAF9', medalText: '#0d3b6e' },
  ];
  return (
    <div style={{
      background: '#fff', borderRadius: 16, padding: 22,
      border: '1.5px solid #e8e8e5',
      boxShadow: '0 24px 60px rgba(108,92,231,.10), 0 4px 12px rgba(0,0,0,.04)',
      transform: 'rotate(1.5deg)',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid #eeeeeb',
      }}>
        <div>
          <div style={{ fontSize: 10, color: '#888', fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.08em' }}>COMPARATIF #047</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: '#111', marginTop: 2 }}>Outils IA — création contenu</div>
        </div>
        <span style={{
          fontSize: 9.5, fontWeight: 700, color: '#fff', background: '#00B388',
          padding: '3px 8px', borderRadius: 12, letterSpacing: '0.05em',
        }}>★ TOP READ</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {tools.map(t => (
          <div key={t.rank} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{
              width: 22, height: 22, borderRadius: '50%', background: t.medal,
              fontSize: 11, fontWeight: 700, color: t.medalText,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>{t.rank}</span>
            <div style={{
              width: 26, height: 26, borderRadius: 6, background: t.color, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10, fontWeight: 700, color: '#fff',
            }}>{t.name.slice(0,2)}</div>
            <div style={{ flex: 1, fontSize: 12, fontWeight: 600, color: '#111' }}>{t.name}</div>
            <div style={{ width: 70, height: 4, background: '#f0f0ed', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ width: (t.score/20)*100 + '%', height: '100%', background: t.medal }}></div>
            </div>
            <span style={{ fontSize: 11.5, fontWeight: 700, width: 32, textAlign: 'right', color: '#111' }}>{t.score}/20</span>
          </div>
        ))}
      </div>
      <div style={{
        marginTop: 12, paddingTop: 12, borderTop: '1px solid #eeeeeb',
        fontSize: 11, color: '#888', display: 'flex', justifyContent: 'space-between',
      }}>
        <span>+ 12 autres outils analysés</span>
        <span style={{ color: '#6C5CE7', fontWeight: 600 }}>Lire →</span>
      </div>
    </div>
  );
}

/* ───── CATEGORIES ───── */
function CategoriesA({ active, onChange }) {
  const cats = [{ id: 'all', label: 'Tout', color: '#111', icon: '★', count: window.ARTICLES.length }, ...window.CATEGORIES];
  return (
    <section style={{ marginBottom: 44 }}>
      <SectionHeadA title="Explore par catégorie" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: 10 }}>
        {cats.map(c => (
          <CategoryBadgeA
            key={c.id} cat={c}
            active={active === c.id}
            onClick={() => onChange(c.id)}
          />
        ))}
      </div>
    </section>
  );
}

function CategoryBadgeA({ cat, active, onClick }) {
  // hex → rgba helper
  const hexToRgba = (hex, alpha) => {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };
  return (
    <button
      onClick={onClick}
      className="cat-badge-a"
      style={{
        background: active ? cat.color : hexToRgba(cat.color, 0.10),
        border: '1.5px solid ' + (active ? cat.color : hexToRgba(cat.color, 0.25)),
        borderRadius: 14, padding: '14px 12px', cursor: 'pointer',
        color: active ? '#fff' : cat.color,
        display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 8,
        transition: 'all .18s', fontFamily: 'inherit', textAlign: 'left',
      }}
    >
      <span style={{ fontSize: 22, lineHeight: 1 }}>{cat.icon}</span>
      <div style={{ width: '100%' }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.2, color: active ? '#fff' : '#111' }}>{cat.label}</div>
        <div style={{
          fontSize: 10.5, marginTop: 8,
          fontFamily: "'JetBrains Mono', monospace",
          color: active ? 'rgba(255,255,255,.85)' : hexToRgba(cat.color, 0.85),
          fontWeight: 600,
        }}>{cat.count} articles</div>
      </div>
    </button>
  );
}

/* ───── SECTION HEADING (réutilisée du style article) ───── */
function SectionHeadA({ title, sub, kicker }) {
  return (
    <div style={{ textAlign: 'center', margin: '4px 0 22px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 1, background: '#e0e0dc', zIndex: 0 }}></div>
      <div style={{ position: 'relative', display: 'inline-block', background: '#fff', padding: '0 24px', zIndex: 1 }}>
        <h2 style={{
          fontSize: 22, fontWeight: 700, color: '#111', letterSpacing: '-0.01em', margin: 0,
        }}>{title}</h2>
      </div>
      {sub && <div style={{ fontSize: 13, color: '#888', marginTop: 8 }}>{sub}</div>}
    </div>
  );
}

/* ───── GRID ARTICLES ───── */
function ArticlesGridA({ articles }) {
  const featured = articles[0];
  const subFeatured = articles.slice(1, 4);
  const rest = articles.slice(4);
  return (
    <section style={{ marginBottom: 50 }}>
      <SectionHeadA title="Articles récents" sub="Comparatifs, tutoriels, cas d'usages, analyses et recommandations" />
      {featured && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr', gap: 22, marginBottom: 22 }}>
          <FeaturedArticleA a={featured} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {subFeatured.map(a => <SubFeaturedArticleA key={a.id} a={a} />)}
          </div>
        </div>
      )}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22,
      }}>
        {rest.map(a => <ArticleCardA key={a.id} a={a} />)}
      </div>
    </section>
  );
}

function SubFeaturedArticleA({ a }) {
  return (
    <article className="hover-lift" style={{
      border: '1px solid #eeeeeb', borderRadius: 12, overflow: 'hidden',
      background: '#fff', cursor: 'pointer', transition: 'all .2s',
      display: 'flex', gap: 14, padding: 12, flex: 1, minHeight: 0,
    }}>
      <div style={{
        background: window.COVERS[a.cover], width: 120, flexShrink: 0,
        borderRadius: 8, position: 'relative',
      }}>
        {a.badge && (
          <div style={{
            position: 'absolute', top: 8, left: 8, fontSize: 9.5, fontWeight: 600,
            background: 'rgba(255,255,255,.95)', color: '#111', padding: '2px 7px',
            borderRadius: 10,
          }}>{a.badge}</div>
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }}>
          <span style={{
            fontSize: 9.5, fontWeight: 700, color: a.typeColor,
            textTransform: 'uppercase', letterSpacing: '0.1em',
          }}>{a.type}</span>
          <span style={{ color: '#ccc' }}>·</span>
          <span style={{ fontSize: 11, color: '#888' }}>{a.read}</span>
        </div>
        <h4 style={{
          fontSize: 15, fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.01em',
          margin: '0 0 6px', color: '#111', textWrap: 'balance',
        }}>{a.title}</h4>
        <p style={{
          fontSize: 12, lineHeight: 1.45, color: '#666', margin: 0,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>{a.excerpt}</p>
      </div>
    </article>
  );
}

function FeaturedArticleA({ a }) {
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 28,
      border: '1.5px solid #e8e8e5', borderRadius: 16, overflow: 'hidden',
      background: '#fff', cursor: 'pointer', transition: 'all .2s',
    }}
    className="hover-lift">
      <div style={{
        background: window.COVERS[a.cover], minHeight: 300, position: 'relative',
        display: 'flex', alignItems: 'flex-end', padding: 28,
      }}>
        <div style={{
          position: 'absolute', top: 18, left: 18, fontSize: 10.5, fontWeight: 700,
          letterSpacing: '0.08em', textTransform: 'uppercase',
          background: 'rgba(255,255,255,.92)', color: '#111', padding: '5px 10px',
          borderRadius: 4,
        }}>★ À la une</div>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {a.tools.map(t => (
            <span key={t} style={{
              fontSize: 11, padding: '4px 10px', borderRadius: 4,
              background: 'rgba(255,255,255,.95)', color: '#111', fontWeight: 600,
            }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
          <span style={{
            fontSize: 10.5, fontWeight: 700, color: a.typeColor,
            textTransform: 'uppercase', letterSpacing: '0.1em',
          }}>{a.type}</span>
          <span style={{ color: '#ccc' }}>·</span>
          <span style={{ fontSize: 12, color: '#888' }}>{a.read}</span>
          <span style={{ color: '#ccc' }}>·</span>
          <span style={{ fontSize: 12, color: '#888' }}>{a.date}</span>
        </div>
        <h3 style={{
          fontSize: 30, fontWeight: 700, lineHeight: 1.15, letterSpacing: '-0.02em',
          margin: '0 0 14px', color: '#111', textWrap: 'balance',
        }}>{a.title}</h3>
        <p style={{
          fontSize: 14.5, lineHeight: 1.55, color: '#555', margin: '0 0 20px',
        }}>{a.excerpt}</p>
        <div style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>
          Lire le comparatif <span style={{ marginLeft: 4 }}>→</span>
        </div>
      </div>
    </div>
  );
}

function ArticleCardA({ a }) {
  return (
    <article className="hover-lift" style={{
      border: '1px solid #eeeeeb', borderRadius: 12, overflow: 'hidden',
      background: '#fff', cursor: 'pointer', transition: 'all .2s',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        background: window.COVERS[a.cover], height: 150, position: 'relative',
        display: 'flex', alignItems: 'flex-end', padding: 14,
      }}>
        {a.badge && (
          <div style={{
            position: 'absolute', top: 12, right: 12, fontSize: 10, fontWeight: 600,
            background: 'rgba(255,255,255,.95)', color: '#111', padding: '3px 8px',
            borderRadius: 12,
          }}>{a.badge}</div>
        )}
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {a.tools.slice(0,3).map(t => (
            <span key={t} style={{
              fontSize: 10, padding: '3px 7px', borderRadius: 3,
              background: 'rgba(255,255,255,.95)', color: '#111', fontWeight: 600,
            }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ padding: '14px 16px 18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
          <span style={{
            fontSize: 9.5, fontWeight: 700, color: a.typeColor,
            textTransform: 'uppercase', letterSpacing: '0.08em',
          }}>{a.type}</span>
          <span style={{ color: '#ccc' }}>·</span>
          <span style={{ fontSize: 11, color: '#888' }}>{a.read}</span>
        </div>
        <h4 style={{
          fontSize: 16, fontWeight: 700, lineHeight: 1.25, letterSpacing: '-0.01em',
          margin: '0 0 8px', color: '#111', textWrap: 'balance',
        }}>{a.title}</h4>
        <p style={{
          fontSize: 12.5, lineHeight: 1.5, color: '#666', margin: '0 0 12px', flex: 1,
        }}>{a.excerpt}</p>
        <div style={{ fontSize: 11.5, color: '#888' }}>{a.date}</div>
      </div>
    </article>
  );
}

/* ───── NEWSLETTER ───── */
function NewsletterA() {
  return (
    <section style={{
      background: '#fffbef', border: '1.5px solid #ffd966', borderRadius: 16,
      padding: '36px 40px', marginBottom: 50, position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 36, alignItems: 'center' }}>
        <div>
          <div style={{
            fontSize: 11, fontWeight: 700, color: '#7a5000', letterSpacing: '0.1em',
            textTransform: 'uppercase', marginBottom: 12,
          }}>📬 Newsletter Reflex IA</div>
          <h3 style={{
            fontSize: 34, fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em',
            margin: '0 0 14px', color: '#111',
          }}>
            Un comparatif IA <span style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontStyle: 'italic' }}>tous les jeudis.</span>
          </h3>
          <p style={{ fontSize: 14, color: '#555', lineHeight: 1.55, margin: '0 0 20px' }}>
            Le vendredi, les outils qu'on a testés. Le mardi, un tuto pas-à-pas.
            Zéro spam, désabonnement en 1 clic. <strong>4 200+ abonnés.</strong>
          </p>
          <form style={{ display: 'flex', gap: 8, maxWidth: 460 }}>
            <input
              type="email" placeholder="ton@email.com"
              style={{
                flex: 1, padding: '12px 16px', borderRadius: 999,
                border: '1.5px solid #ffd966', background: '#fff',
                fontSize: 13.5, fontFamily: 'inherit', outline: 'none',
              }}
            />
            <button style={{
              background: '#111', color: '#fff', border: 'none', borderRadius: 999,
              padding: '12px 22px', fontSize: 13.5, fontWeight: 600, cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}>S'abonner →</button>
          </form>
        </div>
        <div style={{
          background: '#fff', border: '1.5px solid #f0e0a0', borderRadius: 12,
          padding: 18, fontSize: 12, color: '#555', lineHeight: 1.6,
        }}>
          <div style={{ fontSize: 11, color: '#999', marginBottom: 8, fontFamily: "'JetBrains Mono', monospace" }}>
            DERNIER NUMÉRO · 25 avr. 2026
          </div>
          <div style={{ fontWeight: 700, color: '#111', marginBottom: 8, fontSize: 13 }}>
            #047 — Manus, Devin, Genspark : qui mérite ton temps ?
          </div>
          <div style={{ marginBottom: 6 }}>→ Le tableau de comparaison à 4 critères</div>
          <div style={{ marginBottom: 6 }}>→ Le tuto : ton 1er agent en 12 min</div>
          <div>→ La pépite de la semaine 💎</div>
        </div>
      </div>
    </section>
  );
}

/* ───── FOOTER ───── */
function FooterA() {
  return (
    <footer style={{
      borderTop: '1px solid #eeeeeb', paddingTop: 28, fontSize: 12, color: '#888',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    }}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
        <span style={{ fontWeight: 800, color: '#111' }}>reflex<span style={{ color: '#E84393' }}>·</span>ia</span>
        <span>© 2026 — L'IA simple, pour tout le monde.</span>
      </div>
      <div style={{ display: 'flex', gap: 22 }}>
        <a href="#" style={{ color: '#888', textDecoration: 'none' }}>À propos</a>
        <a href="#" style={{ color: '#888', textDecoration: 'none' }}>Contact</a>
        <a href="#" style={{ color: '#888', textDecoration: 'none' }}>LinkedIn</a>
        <a href="#" style={{ color: '#888', textDecoration: 'none' }}>Mentions légales</a>
      </div>
    </footer>
  );
}

// Hover styles
if (!document.getElementById('hover-styles-a')) {
  const s = document.createElement('style');
  s.id = 'hover-styles-a';
  s.textContent = `
    .hover-lift:hover { transform: translateY(-3px); box-shadow: 0 12px 28px rgba(0,0,0,.08); border-color: #d4d4d0; }
  `;
  document.head.appendChild(s);
}

window.VariationA = VariationA;
