import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Cake,
  Phone,
  Pill,
  RotateCcw,
  ShieldCheck,
  ShoppingCart,
  Star,
} from 'lucide-react';

function PreviewWindow({ url, children }) {
  return (
    <div className="preview-window">
      <div className="preview-chrome">
        <div className="preview-dots" aria-hidden="true">
          <span style={{ background: '#fb7185' }} />
          <span style={{ background: '#fbbf24' }} />
          <span style={{ background: '#34d399' }} />
        </div>
        <span className="preview-url">{url}</span>
        <span style={{ width: 22 }} aria-hidden="true" />
      </div>
      <div className="preview-content">{children}</div>
    </div>
  );
}

/* ==========================================================================
   PROJECT 1: MedEase Interactive Mini Storefront Preview
   ========================================================================== */
function MedEasePreview({ url }) {
  const [role, setRole] = useState('customer');
  const [cart, setCart] = useState(2);

  const medicines = [
    { name: 'Paracetamol 650mg', meta: 'Strip of 15 • In Stock', price: '₹32' },
    { name: 'Vitamin D3 Capsules', meta: 'Bottle of 30 • Verified', price: '₹240' },
    { name: 'Electrolyte Hydration', meta: 'Pack of 10 • Express', price: '₹115' },
  ];

  const orders = [
    { name: 'Order #ME-2041', meta: 'Customer • 3 items', status: 'Ready' },
    { name: 'Order #ME-2042', meta: 'Customer • 1 item', status: 'Packed' },
    { name: 'Stock Alert: D3', meta: 'Inventory • 18 left', status: 'Restock' },
  ];

  return (
    <PreviewWindow url={url}>
      <div className="med-topbar">
        <div className="med-brand">
          <Pill size={14} color="#f472b6" />
          <span>MedEase</span>
        </div>
        <div className="med-role-switch" role="group" aria-label="Switch preview role">
          <button
            type="button"
            className={`med-role-btn ${role === 'customer' ? 'active' : ''}`}
            onClick={() => setRole('customer')}
          >
            Customer
          </button>
          <button
            type="button"
            className={`med-role-btn ${role === 'pharmacy' ? 'active' : ''}`}
            onClick={() => setRole('pharmacy')}
          >
            Pharmacy
          </button>
        </div>
      </div>

      <div className="med-stats-row">
        <div className="med-stat">
          <span>Auth</span>
          <strong>JWT</strong>
        </div>
        <div className="med-stat">
          <span>{role === 'customer' ? 'Cart' : 'Orders'}</span>
          <strong>{role === 'customer' ? `${cart} items` : '12 live'}</strong>
        </div>
        <div className="med-stat">
          <span>DB</span>
          <strong>Postgres</strong>
        </div>
      </div>

      <div className="med-list">
        {role === 'customer'
          ? medicines.map((m) => (
              <div key={m.name} className="med-item">
                <div className="med-item-info">
                  <strong>{m.name}</strong>
                  <span>
                    {m.meta} • {m.price}
                  </span>
                </div>
                <button
                  type="button"
                  className="med-add-btn"
                  onClick={() => setCart((c) => c + 1)}
                  aria-label={`Add ${m.name} to preview cart`}
                >
                  + Cart
                </button>
              </div>
            ))
          : orders.map((o) => (
              <div key={o.name} className="med-item">
                <div className="med-item-info">
                  <strong>{o.name}</strong>
                  <span>{o.meta}</span>
                </div>
                <span className="med-add-btn">{o.status}</span>
              </div>
            ))}
      </div>

      <div className="med-footer-pill">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <ShieldCheck size={12} /> Role-Based REST API
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <ShoppingCart size={12} /> {cart}
        </span>
      </div>
    </PreviewWindow>
  );
}

/* ==========================================================================
   PROJECT 2: Smart Contact Manager Interactive Preview
   ========================================================================== */
function ContactsPreview({ url }) {
  const [tab, setTab] = useState('all');
  const [favs, setFavs] = useState({ ananya: true, rohan: false, priya: true });

  const contacts = [
    { id: 'ananya', name: 'Ananya Reddy', sub: 'Birthday • Next week', recent: true, bday: true, grad: 'linear-gradient(135deg,#8b5cf6,#ec4899)' },
    { id: 'rohan', name: 'Rohan Kumar', sub: 'Called 2 hours ago', recent: true, bday: false, grad: 'linear-gradient(135deg,#38bdf8,#6366f1)' },
    { id: 'priya', name: 'Priya Nair', sub: 'UI Study Group', recent: false, bday: true, grad: 'linear-gradient(135deg,#f43f5e,#a855f7)' },
  ];

  const toggleFav = (id) => setFavs((prev) => ({ ...prev, [id]: !prev[id] }));

  const filtered = contacts.filter((c) => {
    if (tab === 'fav') return favs[c.id];
    if (tab === 'bday') return c.bday;
    return true;
  });

  return (
    <PreviewWindow url={url}>
      <div className="cm-header">
        <strong style={{ fontSize: '0.8rem', fontFamily: 'var(--font-display)' }}>
          Contacts
        </strong>
        <div className="cm-tabs">
          <button
            type="button"
            className={`cm-tab ${tab === 'all' ? 'active' : ''}`}
            onClick={() => setTab('all')}
          >
            All
          </button>
          <button
            type="button"
            className={`cm-tab ${tab === 'fav' ? 'active' : ''}`}
            onClick={() => setTab('fav')}
          >
            Favs
          </button>
          <button
            type="button"
            className={`cm-tab ${tab === 'bday' ? 'active' : ''}`}
            onClick={() => setTab('bday')}
          >
            <Cake size={10} style={{ display: 'inline', verticalAlign: '-1px' }} /> Soon
          </button>
        </div>
      </div>

      <div className="cm-list">
        {filtered.length === 0 ? (
          <div className="cm-row" style={{ justifyContent: 'center', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
            No matching preview contacts
          </div>
        ) : (
          filtered.map((c) => (
            <div key={c.id} className="cm-row">
              <div className="cm-person">
                <span className="cm-avatar" style={{ background: c.grad }}>
                  {c.name[0]}
                </span>
                <div>
                  <div className="cm-name">{c.name}</div>
                  <div className="cm-sub">
                    {c.recent && (
                      <Phone size={9} style={{ display: 'inline', marginRight: 3, verticalAlign: '-1px' }} />
                    )}
                    {c.sub}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className={`cm-star ${favs[c.id] ? 'fav' : ''}`}
                aria-label={`Toggle favourite for ${c.name}`}
                onClick={() => toggleFav(c.id)}
              >
                <Star size={14} fill={favs[c.id] ? '#facc15' : 'none'} />
              </button>
            </div>
          ))
        )}
      </div>
    </PreviewWindow>
  );
}

/* ==========================================================================
   PROJECT 3: Playable Mini 2048 Game Preview
   ========================================================================== */
const INITIAL_BOARD = [
  [2, 0, 4, 8],
  [0, 16, 0, 2],
  [4, 0, 64, 0],
  [2, 8, 16, 128],
];

const tileStyleMap = {
  0: { bg: 'rgba(255,255,255,0.035)', color: 'transparent' },
  2: { bg: 'rgba(139,92,246,0.22)', color: '#e9d5ff' },
  4: { bg: 'rgba(139,92,246,0.38)', color: '#f3e8ff' },
  8: { bg: 'rgba(168,85,247,0.58)', color: '#fff' },
  16: { bg: 'rgba(192,38,211,0.68)', color: '#fff' },
  32: { bg: 'rgba(236,72,153,0.74)', color: '#fff' },
  64: { bg: 'linear-gradient(135deg,#ec4899,#f43f5e)', color: '#fff' },
  128: { bg: 'linear-gradient(135deg,#6366f1,#38bdf8)', color: '#fff' },
  256: { bg: 'linear-gradient(135deg,#8b5cf6,#ec4899,#38bdf8)', color: '#fff' },
  512: { bg: 'linear-gradient(135deg,#f59e0b,#ec4899)', color: '#fff' },
  1024: { bg: 'linear-gradient(135deg,#10b981,#38bdf8)', color: '#fff' },
  2048: { bg: 'linear-gradient(135deg,#facc15,#ec4899)', color: '#fff' },
};

function slideRowLeft(row) {
  const nums = row.filter((v) => v !== 0);
  let gained = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    if (nums[i] === nums[i + 1]) {
      nums[i] *= 2;
      gained += nums[i];
      nums[i + 1] = 0;
    }
  }
  const merged = nums.filter((v) => v !== 0);
  while (merged.length < 4) merged.push(0);
  return { row: merged, gained };
}

function rotateCW(board) {
  return board[0].map((_, c) => board.map((row) => row[c]).reverse());
}

function spawnTile(board) {
  const empty = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) empty.push([r, c]);
    }
  }
  if (empty.length === 0) return board;
  const [r, c] = empty[Math.floor(Math.random() * empty.length)];
  const next = board.map((row) => [...row]);
  next[r][c] = Math.random() < 0.85 ? 2 : 4;
  return next;
}

function Game2048Preview({ url }) {
  const [board, setBoard] = useState(INITIAL_BOARD);
  const [score, setScore] = useState(248);

  const move = (dir) => {
    const rotMap = { left: 0, down: 1, right: 2, up: 3 };
    const rots = rotMap[dir];
    let b = board.map((r) => [...r]);
    for (let i = 0; i < rots; i++) b = rotateCW(b);

    let gained = 0;
    const slid = b.map((row) => {
      const res = slideRowLeft(row);
      gained += res.gained;
      return res.row;
    });

    let back = slid;
    for (let i = 0; i < (4 - rots) % 4; i++) back = rotateCW(back);

    const changed = JSON.stringify(back) !== JSON.stringify(board);
    if (changed) {
      setBoard(spawnTile(back));
      setScore((s) => s + gained);
    }
  };

  const reset = () => {
    setBoard(INITIAL_BOARD);
    setScore(248);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      move('left');
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      move('right');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      move('up');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      move('down');
    }
  };

  return (
    <PreviewWindow url={url}>
      <div className="g2048-head">
        <strong style={{ fontSize: '0.84rem', fontFamily: 'var(--font-display)' }}>2048</strong>
        <div className="g2048-score">
          <span>Score: {score}</span>
          <button
            type="button"
            className="g2048-btn"
            onClick={reset}
            aria-label="Reset 2048 mini game"
            title="Reset board"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <div
        className="g2048-board"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="Interactive 2048 preview board. Use arrow keys or buttons below."
      >
        {board.flat().map((val, idx) => {
          const st = tileStyleMap[val] || tileStyleMap[2048];
          return (
            <div
              key={idx}
              className="g2048-tile"
              style={{
                background: st.bg,
                color: st.color,
                boxShadow: val >= 64 ? '0 0 14px -2px rgba(236,72,153,0.45)' : 'none',
              }}
            >
              {val || ''}
            </div>
          );
        })}
      </div>

      <div className="g2048-controls" aria-label="2048 direction controls">
        <button type="button" className="g2048-btn" onClick={() => move('left')} aria-label="Move left">
          <ArrowLeft size={12} />
        </button>
        <button type="button" className="g2048-btn" onClick={() => move('up')} aria-label="Move up">
          <ArrowUp size={12} />
        </button>
        <button type="button" className="g2048-btn" onClick={() => move('down')} aria-label="Move down">
          <ArrowDown size={12} />
        </button>
        <button type="button" className="g2048-btn" onClick={() => move('right')} aria-label="Move right">
          <ArrowRight size={12} />
        </button>
      </div>
    </PreviewWindow>
  );
}

export function ProjectPreview({ type, url }) {
  if (type === 'medease') return <MedEasePreview url={url} />;
  if (type === 'contacts') return <ContactsPreview url={url} />;
  return <Game2048Preview url={url} />;
}
