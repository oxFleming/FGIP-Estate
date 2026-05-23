// Direction 3 — "Sky to Stone"
// Modernist aesthetic. The narrative zooms inward across the page —
// from orbital view of the Lagos corridor → estate masterplan → a
// single villa → into a room → to a detail — then expands again to
// the infrastructure that holds it together, plus availability for
// resident and investor audiences. Scale is the storytelling device.

const D3 = () => {
  const aud = useAudience();
  return (
  <div style={{ padding: '20px 20px 60px', background: '#efebe1', color: '#1f1d18', minHeight: '100%' }}>
    <NavBar brand="FGIP&nbsp;·&nbsp;LEGACY" />

    {/* 01 — Orbital */}
    <Scene n={1} annotations={[
      { tag: 'scrub', text: <span>Scroll drives camera <b>z-depth</b>. 6,000m altitude → 0m over 8 screens.</span> },
      { tag: 'pin', text: <span>Altitude readout pinned bottom-left, counts down with progress.</span> },
    ]} frame={
      <Frame label="Scene 01 · Altitude 6,000m" height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', background: 'radial-gradient(ellipse at center, #6a8474 0%, #3a4a3a 60%, #1a2418 100%)' }}>
            <Imgish label="Satellite · Lagos corridor · Ogun State" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            <div style={{ position: 'absolute', top: 16, left: 16, fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.15em', color: '#efebe1' }}>
              LAT 6.84° N &nbsp;·&nbsp; LON 3.45° E
            </div>
            <div style={{ position: 'absolute', bottom: 16, left: 16, color: '#efebe1' }}>
              <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.2em', opacity: 0.7 }}>ALTITUDE</div>
              <div className="wf-display" style={{ fontSize: 30, fontStyle: 'italic' }}>6,000 m</div>
            </div>
            <div style={{ position: 'absolute', top: 16, right: 16, color: '#efebe1', textAlign: 'right' }}>
              <Eyebrow color="#c9b274">FGIP Legacy Luxury Estate</Eyebrow>
              <Title size={22} italic style={{ color: '#efebe1' }}>Ogun State, Nigeria</Title>
            </div>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 60, height: 60, border: '1.5px solid #efebe1', borderRadius: '50%' }}>
              <div style={{ position: 'absolute', inset: '-30px', border: '1px dashed #efebe1', borderRadius: '50%', opacity: 0.4 }} />
            </div>
          </div>
          <HandNote color="#3a4a3a" style={{ position: 'absolute', bottom: -6, right: 80, fontSize: 14 }}>scroll = altitude descend</HandNote>
        </div>
      </Frame>
    } />

    {/* 02 — Estate plan */}
    <Scene n={2} annotations={[
      { tag: 'zoom', text: <span>Camera descends. Masterplan diagram fades in, drawn stroke-by-stroke.</span> },
      { tag: 'text', text: <span>Project name unfurls character-by-character.</span> },
    ]} frame={
      <Frame label="Scene 02 · Altitude 800m · The plan" height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', background: '#dcd6c4' }}>
            <svg width="100%" height="100%" viewBox="0 0 400 220" style={{ position: 'absolute', inset: 0 }}>
              <path d="M40,180 Q60,140 100,130 T180,120 T260,110 T360,80" fill="none" stroke="#3a4a3a" strokeWidth="1.5"/>
              <path d="M20,100 Q120,60 240,50 T380,40" fill="none" stroke="#3a4a3a" strokeWidth="1" opacity="0.5"/>
              {/* Phase 1 cluster */}
              <rect x="80" y="120" width="120" height="60" fill="none" stroke="#c25d3a" strokeWidth="1.2" strokeDasharray="3 2"/>
              <text x="84" y="118" fontSize="9" fontFamily="JetBrains Mono" fill="#c25d3a">PHASE 1 · 500 UNITS</text>
              {Array.from({ length: 28 }).map((_, i) => {
                const x = 86 + (i % 7) * 16;
                const y = 128 + Math.floor(i / 7) * 12;
                return <rect key={i} x={x} y={y} width="5" height="5" fill="#c25d3a"/>;
              })}
              {/* Future phases */}
              {Array.from({ length: 40 }).map((_, i) => {
                const x = 220 + (i % 10) * 14;
                const y = 60 + Math.floor(i / 10) * 12;
                return <rect key={i} x={x} y={y} width="4" height="4" fill="#1f1d18" opacity="0.45"/>;
              })}
              <rect x="160" y="80" width="14" height="14" fill="#1f1d18"/>
              <text x="180" y="90" fontSize="9" fontFamily="JetBrains Mono">CLUBHOUSE · SCHOOL</text>
            </svg>
            <div style={{ position: 'absolute', top: 16, right: 16, textAlign: 'right' }}>
              <Eyebrow color="#3a4a3a">The masterplan</Eyebrow>
              <Title size={22} italic>1,500 residences.</Title>
              <Title size={22} italic style={{ marginTop: 2 }}>Five precincts.</Title>
            </div>
            <div style={{ position: 'absolute', bottom: 14, left: 14, fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.18em' }}>ALT. 800m · PHASE 1 IN ORANGE</div>
          </div>
        </div>
      </Frame>
    } />

    {/* 03 — One villa from above */}
    <Scene n={3} annotations={[
      { tag: 'zoom', text: <span>One villa fills frame. Roof plan converts to perspective render.</span> },
      { tag: 'sticky', text: <span>Three home-type tabs sticky-pin in viewport while details scroll.</span> },
    ]} frame={
      <Frame label="Scene 03 · Altitude 80m · A home" height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, height: '100%' }}>
            <Imgish label="Detached Villa · aerial render" h={'100%'} style={{ height: '100%' }} />
            <div>
              <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
                <div className="wf-mono" style={{ fontSize: 9, padding: '4px 8px', background: '#1f1d18', color: '#efebe1', letterSpacing: '0.1em' }}>TERRACE</div>
                <div className="wf-mono" style={{ fontSize: 9, padding: '4px 8px', border: '1px solid #1f1d18', letterSpacing: '0.1em' }}>VILLA</div>
                <div className="wf-mono" style={{ fontSize: 9, padding: '4px 8px', border: '1px solid #1f1d18', letterSpacing: '0.1em' }}>SIGNATURE</div>
              </div>
              <Title size={20} italic>The Detached Villa</Title>
              <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.1em', marginTop: 4 }}>4 BR · 360m² · private garden</div>
              <Body style={{ marginTop: 10 }}>
                Already the most-reserved plan of Phase 1. Twelve north-facing windows for cross-breeze, a deck the length of the structure, optional pool. First completions Q4 2026.
              </Body>
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* 04 — Through the window */}
    <Scene n={4} annotations={[
      { tag: 'mask', text: <span><b>Mask reveal</b> — camera pushes through the villa window, becomes the room.</span> },
      { tag: 'parallax', text: <span>Curtain at 1.2×, mid table at 1.0×, view outside at 0.5×.</span> },
    ]} frame={
      <Frame label="Scene 04 · Inside" height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Imgish label="Living room · morning · garden view" h={'100%'} style={{ height: '100%' }} />
          <div style={{ position: 'absolute', left: 22, bottom: 22, right: 22 }}>
            <div className="wf-display" style={{ fontSize: 18, fontStyle: 'italic', color: '#efebe1', maxWidth: 360 }}>
              "A house where you'll be able to hear the morning."
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* 05 — Detail (three stills) */}
    <Scene n={5} annotations={[
      { tag: 'macro', text: <span>Zoom into single details. Texture, ritual, slow.</span> },
      { tag: 'pin', text: <span>Tiny scroll-locked vignette held for one full screen.</span> },
    ]} frame={
      <Frame label="Scene 05 · Detail" height={260}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, height: '100%' }}>
            <Imgish label="A meter, ticking" h={'100%'} style={{ height: '100%' }} />
            <Imgish label="Linen folded" h={'100%'} style={{ height: '100%' }} />
            <Imgish label="Tap, running clear" h={'100%'} style={{ height: '100%' }} />
          </div>
          <HandNote color="#c25d3a" rotate={2} style={{ position: 'absolute', bottom: -6, left: 80, fontSize: 14 }}>3 stills · 1 of them is the meter (subtle infra cue)</HandNote>
        </div>
      </Frame>
    } />

    {/* 06 — Pull back to infrastructure spine */}
    <Scene n={6} annotations={[
      { tag: 'pullback', text: <span>Camera <b>pulls back</b> through the wall — exposes the infrastructure layer behind the home.</span> },
      { tag: 'counter', text: <span>The five systems light up with counters: MW, m³/d, km, %, hrs.</span> },
    ]} frame={
      <Frame label="Scene 06 · The Spine" height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Eyebrow color="#3a4a3a">04 — Infrastructure</Eyebrow>
          <Title size={20} italic>What's behind the wall.</Title>
          <Body style={{ marginTop: 6, maxWidth: 500 }}>The reason Phase 1 is reserving the way it is: every system that fails in Lagos, engineered into this one — before a single house is sold.</Body>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginTop: 12 }}>
            {[
              { v: '32 MW', l: 'Power', d: 'Independent generation' },
              { v: '6,000m³', l: 'Water', d: 'Treated · per day' },
              { v: '48 km', l: 'Roads', d: 'Tarred · lit · drained' },
              { v: 'Full', l: 'Drainage', d: 'For Ogun rainfall' },
              { v: '24/7', l: 'Security', d: 'Cordon · patrol · CCTV' },
            ].map((s,i)=>(
              <div key={i} style={{ borderTop: '2px solid #1f1d18', paddingTop: 8 }}>
                <div className="wf-display" style={{ fontSize: 22, fontStyle: 'italic' }}>{s.v}</div>
                <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.15em', marginTop: 4, color: '#c25d3a' }}>{s.l.toUpperCase()}</div>
                <Body size={9} style={{ marginTop: 4 }}>{s.d}</Body>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    } />

    {/* 07 — Voices */}
    <Scene n={7} annotations={[
      { tag: 'reveal', text: <span>Camera pulls back further; residents appear with audio on hover.</span> },
      { tag: 'cursor', text: <span>Custom cursor becomes a play-arrow over portrait tiles.</span> },
    ]} frame={
      <Frame label="Scene 07 · Voices" height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Eyebrow color="#3a4a3a">05 — First in line</Eyebrow>
          <Title size={22} italic>The first reservations.</Title>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 12 }}>
            {[
              { n: 'Adaeze', y: 'Reserving Block A' },
              { n: 'Tunde', y: 'Reserving Block B' },
              { n: 'Marcus', y: 'Reserving Block C' },
              { n: 'Ifeoma', y: 'Reserving Block A' },
            ].map((p, i) => (
              <div key={i}>
                <Imgish label={p.n + ' · portrait'} h={90} />
                <div style={{ marginTop: 6, fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.1em' }}>
                  {p.n.toUpperCase()} · {p.y}
                </div>
                <Body size={10} style={{ marginTop: 4 }}>"Tap to hear what mornings here will feel like."</Body>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    } />

    {/* 08 — Availability + Investor */}
    <Scene n={8} annotations={[
      { tag: 'horiz', text: <span>Final scene goes horizontal — inventory list (resident) + funding card (investor).</span> },
      { tag: 'counter', text: <span>"Phase 1 · 38% allocated" — bar grows as scroll lands on it.</span> },
    ]} frame={
      <Frame label="Scene 08 · Where we are today" height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 16, height: '100%' }}>
            <div>
              <Eyebrow color="#3a4a3a">06 — Today</Eyebrow>
              <Title size={24} italic>Phase 1 is underway.</Title>
              <Body style={{ marginTop: 10 }}>
                500 residences. Infrastructure live in 2027. Allocation is staged — speak to us early.
              </Body>
              {/* Allocation bar */}
              <div style={{ marginTop: 14 }}>
                <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.15em', marginBottom: 4 }}>PHASE 1 ALLOCATION</div>
                <div style={{ height: 8, background: '#1f1d18', opacity: 0.15, position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, width: '38%', background: '#c25d3a' }} />
                </div>
                <div className="wf-mono" style={{ fontSize: 9, marginTop: 4, color: '#c25d3a' }}>38% ALLOCATED · 310 UNITS REMAIN</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {(aud === 'resident' || aud === 'both') && (
                <div className="wf-box" style={{ padding: 12, background: '#faf6ec' }}>
                  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.15em', color: '#c25d3a' }}>RESIDENT</div>
                  <Title size={18} italic style={{ marginTop: 4 }}>Reserve a home.</Title>
                  <Body size={10} style={{ marginTop: 4 }}>Terrace from ₦95M · Villa from ₦185M · Signature from ₦340M.</Body>
                  <div style={{ marginTop: 8, padding: '6px 14px', display: 'inline-block', background: '#1f1d18', color: '#efebe1', fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}>Book a tour →</div>
                </div>
              )}
              {(aud === 'investor' || aud === 'both') && (
                <div className="wf-box" style={{ padding: 12, background: '#1f1d18', color: '#efebe1', borderColor: '#1f1d18' }}>
                  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.15em', color: '#c9b274' }}>INVESTOR · PHASE 1</div>
                  <Title size={18} italic style={{ marginTop: 4, color: '#efebe1' }}>$184M funding opportunity.</Title>
                  <Body size={10} dark style={{ marginTop: 4 }}>Total Phase 1 cost $285M · Total GDV $549M · Equity, debt, mezzanine tranches.</Body>
                  <div style={{ marginTop: 8, padding: '6px 14px', display: 'inline-block', background: '#c9b274', color: '#1f1d18', fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}>Request the deck →</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Frame>
    } />

  </div>
  );
};

window.D3 = D3;
