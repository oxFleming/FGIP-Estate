// Shared sketchy wireframe primitives used across all three directions.
// Each direction artboard is a tall "filmstrip" of scroll-moment frames,
// each annotated with the GSAP technique driving the scene.

const Frame = ({ idx, total, label, height = 300, children, dark, style = {} }) => (
  <div className={"frame" + (dark ? " dark" : "")} style={{ height, ...style }}>
    {label && <div className="frame-label">{label}</div>}
    {children}
  </div>
);

// A scene row = scroll-tick number + frame (left) + annotation column (right)
const Scene = ({ n, frame, annotations = [], compact }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '40px 1fr 230px', gap: 14, marginBottom: compact ? 14 : 28, position: 'relative' }}>
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', paddingTop: 30 }}>
      <div className="scroll-tick" style={{ position: 'static' }}>{String(n).padStart(2, '0')}</div>
    </div>
    <div>{frame}</div>
    <div className="anno-col" style={{ paddingTop: 24 }}>
      {annotations.map((a, i) => (
        <div className="anno" key={i} style={{ marginBottom: 12 }}>
          {a.tag && <span className="tag">{a.tag}</span>}
          {a.text}
        </div>
      ))}
    </div>
  </div>
);

// A sketchy nav bar — appears at the top of every direction
const NavBar = ({ dark, brand = "FGIP" }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '10px 4px', borderBottom: '1px solid ' + (dark ? '#c9b274' : '#2a2823'),
    marginBottom: 12, fontSize: 11
  }}>
    <div className="wf-display" style={{ fontSize: 22, letterSpacing: '0.12em', fontStyle: 'italic' }}>{brand}</div>
    <div style={{ display: 'flex', gap: 18, fontFamily: "'JetBrains Mono', monospace", textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: 9, opacity: 0.7 }}>
      <span>The Vision</span><span>Masterplan</span><span>Villas</span><span>Lifestyle</span><span>Journal</span>
    </div>
    <div className="wf-box" style={{ padding: '5px 11px', fontSize: 10, fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.08em', textTransform: 'uppercase' }}>Private Tour</div>
  </div>
);

// Text block primitives
const Title = ({ children, dark, size = 28, italic, align = 'left', style = {} }) => (
  <div className="wf-display" style={{
    fontSize: size, lineHeight: 1.05, fontStyle: italic ? 'italic' : 'normal',
    letterSpacing: '-0.01em', color: dark ? '#e8dfc4' : '#1c1a17',
    textAlign: align, ...style
  }}>{children}</div>
);

const Eyebrow = ({ children, color = '#c25d3a', style = {} }) => (
  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color, marginBottom: 8, ...style }}>{children}</div>
);

const Body = ({ children, dark, size = 11, style = {} }) => (
  <div style={{ fontFamily: 'Inter', fontSize: size, lineHeight: 1.45, color: dark ? '#bdb59c' : '#3a352c', maxWidth: 380, ...style }}>{children}</div>
);

// "Note from the designer" — sticky-style postit feel
const HandNote = ({ children, rotate = -2, color = '#c25d3a', style = {} }) => (
  <div className="wf-hand" style={{
    fontSize: 18, color, transform: `rotate(${rotate}deg)`,
    display: 'inline-block', ...style
  }}>{children}</div>
);

// Stub "image" tile with a friendly label
const Imgish = ({ label, h = 120, dark, style = {} }) => (
  <div className={"wf-img" + (dark ? " dark" : "")} style={{ height: h, ...style }}>
    <span className="wf-img-label">{label}</span>
  </div>
);

// Video stub
const Vidish = ({ label, h = 220, dark, style = {} }) => (
  <div className={"wf-img" + (dark ? " dark" : "")} style={{ height: h, ...style }}>
    <div className="video-mark">▶ Video</div>
    <span className="wf-img-label">{label}</span>
  </div>
);

// Live-reactive subscription to the body[data-audience] attribute so each
// direction's final scene can swap between Resident / Investor / Both.
const useAudience = () => {
  const [a, setA] = React.useState(() =>
    (typeof document !== 'undefined' && document.body.getAttribute('data-audience')) || 'both'
  );
  React.useEffect(() => {
    const obs = new MutationObserver(() => {
      setA(document.body.getAttribute('data-audience') || 'both');
    });
    obs.observe(document.body, { attributes: true, attributeFilter: ['data-audience'] });
    return () => obs.disconnect();
  }, []);
  return a;
};

Object.assign(window, { Frame, Scene, NavBar, Title, Eyebrow, Body, HandNote, Imgish, Vidish, useAudience });
