// Direction D — "Director's Cut"
// Best-of merger: A's gate bookends + B's day-to-night sky cycle + C's
// scale-as-storytelling and the wall-pullback that reveals the
// infrastructure spine.
//
// The page starts at golden hour, lifts to 6,000m, descends through the
// masterplan to a single home, runs through a full day inside, pulls
// back through the wall to expose the infrastructure spine at dusk, lights
// up at night, opens to voices + Phase 1 investor card, and closes
// back at dawn. One continuous day. One continuous camera.

const D4 = () => {
  const aud = useAudience();
  return (
  <div style={{ padding: '20px 20px 60px', background: '#0e0d0b', color: '#e8dfc4', minHeight: '100%' }}>
    <NavBar brand="FGIP&nbsp;LEGACY" dark />

    {/* ACT I · The arrival ─────────────────────────────── */}
    <div className="wf-mono" style={{ fontSize: 10, letterSpacing: '0.3em', color: '#c9b274', marginBottom: 8, marginLeft: 50 }}>ACT I · THE ARRIVAL</div>

    {/* 01 — Gates closed at golden hour */}
    <Scene n={1} annotations={[
      { tag: 'pin', text: <span>Pinned 100vh. Wordmark drifts on cursor.</span> },
      { tag: 'clock', text: <span>Page clock starts at <b>18:42 · golden hour</b>. Same sky persists the next scene.</span> },
      { tag: 'scrub', text: <span>Gates split open along the seam as user scrolls.</span> },
      { tag: 'film', text: <span><b>Watch the film</b> opens a 90-second fullscreen cut — alternate path through the brand (Sequel move).</span> },
    ]} frame={
      <Frame label="Scene 01 · 18:42 · The gates" dark height={360}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', background: 'linear-gradient(180deg, #d97a3a 0%, #8a4a2a 60%, #2a1a14 100%)' }}>
            <Imgish dark label="Wrought-iron gates · golden-hour sky" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 18 }}>
              <div />
              <div style={{ textAlign: 'center' }}>
                <Title size={52} italic style={{ color: '#faf6ec', letterSpacing: '0.04em' }}>FGIP Legacy.</Title>
                <div className="wf-display" style={{ color: '#faf6ec', fontSize: 18, fontStyle: 'italic', opacity: 0.92, maxWidth: 420, margin: '14px auto 0', lineHeight: 1.35 }}>A fully integrated estate, built around real life.</div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 22, padding: '5px 16px 5px 5px', border: '1px solid #faf6ec', borderRadius: 40, color: '#faf6ec' }}>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', background: '#faf6ec', color: '#1c1a17', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 9 }}>▶</span>
                  <span className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase' }}>Watch the film</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', color: '#faf6ec' }}>
                <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.18em' }}>scroll to enter ↓</div>
                <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.18em' }}>01 / 15</div>
              </div>
            </div>
          </div>
        </div>
        <HandNote color="#c9b274" style={{ position: 'absolute', bottom: -8, right: 90 }}>day-to-night clock starts here</HandNote>
      </Frame>
    } />

    {/* 02 — Threshold */}
    <Scene n={2} annotations={[
      { tag: 'scrub', text: <span>Gate halves slide L/R, reassembling the wordmark at centre.</span> },
      { tag: 'reveal', text: <span>Palm-lined boulevard fades in from black at 60% scroll.</span> },
    ]} frame={
      <Frame label="Scene 02 · 18:48 · Threshold" dark height={240}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', display: 'grid', gridTemplateColumns: '1fr 2fr 1fr' }}>
            <div style={{ background: '#0a0805', position: 'relative' }}>
              <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 12, background: '#1a1814' }} />
            </div>
            <Imgish dark label="Palm boulevard · dusk · headlights" h={'100%'} style={{ height: '100%' }} />
            <div style={{ background: '#0a0805', position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: '#1a1814' }} />
            </div>
            <HandNote color="#c9b274" style={{ position: 'absolute', top: 8, left: 8 }}>gate L ←</HandNote>
            <HandNote color="#c9b274" style={{ position: 'absolute', top: 8, right: 8 }}>→ gate R</HandNote>
          </div>
        </div>
      </Frame>
    } />

    {/* ACT II · The scale ─────────────────────────────── */}
    <div className="wf-mono" style={{ fontSize: 10, letterSpacing: '0.3em', color: '#c9b274', margin: '18px 0 8px 50px' }}>ACT II · THE SCALE</div>

    {/* 03 — Lift off */}
    <Scene n={3} annotations={[
      { tag: '3d', text: <span><b>The surprise:</b> camera doesn't drive — it <b>rises</b>. Boulevard becomes ground; ground becomes Ogun State.</span> },
      { tag: 'scrub', text: <span>Pre-rendered 3D camera path (Blender → 240-frame image sequence) scroll-scrubbed.</span> },
      { tag: 'counter', text: <span>Altitude readout pinned bottom-left climbs from 0 → 6,000m.</span> },
    ]} frame={
      <Frame label="Scene 03 · 19:00 · Lift off" dark height={320}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', background: 'radial-gradient(ellipse at center, #4a5a48 0%, #2a3a30 50%, #0a1410 100%)' }}>
            <Imgish dark label="Camera ascends · estate becomes a dot" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            <div style={{ position: 'absolute', top: 16, right: 16, color: '#c9b274', textAlign: 'right' }}>
              <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.18em' }}>LAT 6.84° N · LON 3.45° E</div>
            </div>
            <div style={{ position: 'absolute', bottom: 16, left: 16, color: '#c9b274' }}>
              <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.2em', opacity: 0.7 }}>ALTITUDE</div>
              <div className="wf-display" style={{ fontSize: 34, fontStyle: 'italic' }}>6,000 m</div>
            </div>
            <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', width: 50, height: 50, border: '1.5px solid #c9b274', borderRadius: '50%' }}>
              <div style={{ position: 'absolute', inset: '-22px', border: '1px dashed #c9b274', borderRadius: '50%', opacity: 0.4 }} />
            </div>
          </div>
          <HandNote color="#c9b274" style={{ position: 'absolute', bottom: -6, right: 80, fontSize: 14 }}>this is the page's hero 3D moment</HandNote>
        </div>
      </Frame>
    } />

    {/* 04 — The masterplan */}
    <Scene n={4} annotations={[
      { tag: 'zoom', text: <span>Camera descends through the masterplan. Phase 1 cluster lights up first.</span> },
      { tag: 'hover', text: <span>Numbered pins reveal phase cards on hover; "PHASE 1 · 38% ALLOCATED" badge.</span> },
    ]} frame={
      <Frame label="Scene 04 · 19:10 · The masterplan" dark height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14, height: '100%' }}>
            <div style={{ position: 'relative', border: '1px solid #c9b274', background: '#1a1814' }}>
              <svg width="100%" height="100%" viewBox="0 0 300 200" style={{ position: 'absolute', inset: 0 }}>
                <path d="M30,180 C80,140 120,120 160,140 S260,160 280,100 S240,30 180,40 S100,30 60,80 S20,160 30,180 Z" fill="none" stroke="#c9b274" strokeWidth="1" strokeDasharray="3 2" opacity="0.6"/>
                <path d="M50,160 Q120,100 200,90 T280,70" fill="none" stroke="#c25d3a" strokeWidth="1.5"/>
                <rect x="60" y="120" width="80" height="50" fill="none" stroke="#c25d3a" strokeWidth="1.2" strokeDasharray="2 2"/>
                <text x="64" y="118" fontSize="8" fontFamily="JetBrains Mono" fill="#c25d3a">PHASE 1 · 500 UNITS</text>
                {Array.from({ length: 28 }).map((_, i) => {
                  const x = 66 + (i % 8) * 9;
                  const y = 128 + Math.floor(i / 8) * 10;
                  return <rect key={i} x={x} y={y} width="3" height="3" fill="#c25d3a"/>;
                })}
                {Array.from({ length: 40 }).map((_, i) => {
                  const x = 160 + (i % 10) * 12;
                  const y = 50 + Math.floor(i / 10) * 11;
                  return <rect key={i} x={x} y={y} width="3" height="3" fill="#c9b274" opacity="0.35"/>;
                })}
                <rect x="155" y="78" width="12" height="12" fill="#c25d3a"/>
                <text x="170" y="86" fontSize="8" fontFamily="JetBrains Mono" fill="#c9b274">CLUBHOUSE · SCHOOL</text>
              </svg>
              <div className="wf-mono" style={{ position: 'absolute', bottom: 8, left: 8, fontSize: 9, letterSpacing: '0.15em', color: '#c9b274' }}>ALT. 800 m</div>
            </div>
            <div>
              <Eyebrow color="#c9b274">02 — The plan</Eyebrow>
              <Title size={20} italic dark>1,500 residences. Five precincts. One spine.</Title>
              <div style={{ marginTop: 10, fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.08em', lineHeight: 1.9, color: '#c9b274' }}>
                <span style={{ color: '#c25d3a' }}>●</span> Phase 1 · 500 units<br/>
                <span style={{ opacity: 0.5 }}>○</span> Phase 2 · 600 units<br/>
                <span style={{ opacity: 0.5 }}>○</span> Phase 3 · 400 units<br/>
                ─ Clubhouse · school<br/>
                ─ Commercial spine
              </div>
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* 05 — Touchdown · light shifts to dawn */}
    <Scene n={5} annotations={[
      { tag: 'clock', text: <span><b>Time jumps.</b> Sky resets from dusk to dawn — the camera has landed and a new day begins.</span> },
      { tag: 'pin', text: <span>Holds one full screen on the porch detail. Birds fade in (with mute toggle).</span> },
    ]} frame={
      <Frame label="Scene 05 · 05:42 · Touchdown" dark height={260}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'absolute', inset: 18, background: 'linear-gradient(180deg, #d8c4a4 0%, #f4dcb4 40%, #e8c894 70%, #c8a874 100%)' }}>
            <Imgish dark label="Single villa · dawn light · porch" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            <div style={{ position: 'absolute', top: 14, left: 14, fontFamily: 'JetBrains Mono', fontSize: 11, letterSpacing: '0.2em', color: '#1c1a17' }}>05:42</div>
            <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14, textAlign: 'center' }}>
              <div className="wf-display" style={{ fontSize: 22, fontStyle: 'italic', color: '#1c1a17' }}>A new morning. A new estate.</div>
            </div>
          </div>
          <HandNote color="#c9b274" rotate={1} style={{ position: 'absolute', bottom: -8, left: 100 }}>sky resets to dawn · day clock restarts</HandNote>
        </div>
      </Frame>
    } />

    {/* 06 — Manifesto */}
    <Scene n={6} annotations={[
      { tag: 'reveal', text: <span>Five one-line beliefs stagger in (0.4s each). Each pins centre-screen briefly before the next pushes it up. Whitespace does the work.</span> },
      { tag: 'copy', text: <span>Sequel-style declarative tone. No supporting copy. The lines <i>are</i> the argument.</span> },
    ]} frame={
      <Frame label="Scene 06 · A short manifesto" dark height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 50px' }}>
            <Eyebrow color="#c9b274">Between acts · what we believe</Eyebrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 18 }}>
              {[
                "We're not waiting for the grid.",
                "We're building our own.",
                'Infrastructure before architecture.',
                'Allocation before advertisement.',
                'Decades, not seasons.',
              ].map((line, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
                  <span className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.18em', color: '#c9b274', opacity: 0.5, minWidth: 22 }}>0{i+1}</span>
                  <Title size={22} italic dark>{line}</Title>
                </div>
              ))}
            </div>
          </div>
          <HandNote color="#c9b274" style={{ position: 'absolute', bottom: -8, right: 90, fontSize: 14 }}>Sequel-style stagger reveal · pure type</HandNote>
        </div>
      </Frame>
    } />

    {/* ACT III · A life inside ─────────────────────────────── */}
    <div className="wf-mono" style={{ fontSize: 10, letterSpacing: '0.3em', color: '#c9b274', margin: '18px 0 8px 50px' }}>ACT III · A LIFE INSIDE</div>

    {/* 07 — Through the window */}
    <Scene n={7} annotations={[
      { tag: 'mask', text: <span><b>Mask reveal</b> — camera pushes through the villa window into the living room.</span> },
      { tag: 'parallax', text: <span>Curtain at 1.2×, mid table at 1.0×, view outside at 0.5×.</span> },
    ]} frame={
      <Frame label="Scene 07 · 06:30 · Inside" dark height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Imgish dark label="Living room · early morning · view to garden" h={'100%'} style={{ height: '100%' }} />
          <div style={{ position: 'absolute', left: 22, bottom: 22, right: 22 }}>
            <div className="wf-display" style={{ fontSize: 19, fontStyle: 'italic', color: '#e8dfc4', maxWidth: 380 }}>
              "A house where you'll be able to hear the morning."
            </div>
            <Body dark size={10} style={{ marginTop: 6 }}>— A house at FGIP · first occupancy Q4 2026</Body>
          </div>
        </div>
      </Frame>
    } />

    {/* 08 — A day at FGIP montage */}
    <Scene n={8} annotations={[
      { tag: 'horiz', text: <span>Vertical scroll becomes horizontal. Four moments scroll past: pool, school, retail, lagoon.</span> },
      { tag: 'scrub', text: <span>Sky scrubs through 07:00 → 17:30 across the four tiles. Same sequence as Act I, advanced.</span> },
    ]} frame={
      <Frame label="Scene 08 · 09 → 17 · The day" dark height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ height: '100%', display: 'flex', gap: 8 }}>
            {[
              { t: '09:00', n: 'School run', tone: 'On-site K-12, walkable' },
              { t: '12:00', n: 'Resort pool', tone: '50m lap · family pool' },
              { t: '15:00', n: 'Retail spine', tone: 'Café · grocer · clinic' },
              { t: '17:30', n: 'Lagoon walk', tone: 'Boardwalk · sunset bench' },
            ].map((m, i) => (
              <div key={i} style={{ flex: 1, position: 'relative' }}>
                <Imgish dark label={m.n} h={'100%'} style={{ height: '100%' }} />
                <div style={{ position: 'absolute', top: 8, left: 8, fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.15em', color: '#c9b274' }}>{m.t}</div>
                <div style={{ position: 'absolute', bottom: 10, left: 10, right: 10 }}>
                  <Title italic dark size={15}>{m.n}</Title>
                  <Body dark size={9} style={{ marginTop: 2 }}>{m.tone}</Body>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    } />

    {/* ACT IV · The reveal ─────────────────────────────── */}
    <div className="wf-mono" style={{ fontSize: 10, letterSpacing: '0.3em', color: '#c25d3a', margin: '18px 0 8px 50px' }}>ACT IV · THE REVEAL</div>

    {/* 09 — The pullback (killer moment) */}
    <Scene n={9} annotations={[
      { tag: '3d', text: <span><b>HERO MOMENT.</b> Camera pulls back through the living-room wall — entire infrastructure spine revealed behind it.</span> },
      { tag: 'pin', text: <span>Pinned 200vh. The single most-watched second of the page.</span> },
      { tag: 'clock', text: <span>Light becomes dusk. Day ends here.</span> },
    ]} frame={
      <Frame label="Scene 09 · 19:00 · Behind the wall" dark height={340}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', background: 'linear-gradient(180deg, #2a1a14 0%, #4a2a1a 50%, #0e0d0b 100%)' }}>
            <Imgish dark label="Living room dissolving · spine revealed beneath the precinct" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            {/* Spine rails overlay */}
            <div style={{ position: 'absolute', left: 22, right: 22, top: '55%', display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { c: '#c25d3a', l: 'POWER · 32 MW' },
                { c: '#7a9cb8', l: 'WATER · 6,000 m³/d' },
                { c: '#c9b274', l: 'ROADS · 48 km' },
                { c: '#8aa088', l: 'DRAINAGE · full grid' },
                { c: '#e8dfc4', l: 'SECURITY · 24/7' },
              ].map((r,i)=>(
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ flex: 1, height: 2, background: r.c, opacity: 0.85 }} />
                  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.15em', color: r.c, minWidth: 130 }}>{r.l}</div>
                </div>
              ))}
            </div>
            <div style={{ position: 'absolute', top: 18, left: 18, right: 18 }}>
              <Eyebrow color="#c25d3a">03 — What's behind the wall</Eyebrow>
              <Title italic dark size={26} style={{ maxWidth: 480 }}>Every system that fails in Lagos, engineered into this one.</Title>
            </div>
          </div>
          <HandNote color="#c25d3a" style={{ position: 'absolute', bottom: -8, left: 100, fontSize: 16, fontWeight: 700 }}>★ the second the page is built around</HandNote>
        </div>
      </Frame>
    } />

    {/* 10 — Estate spec sheet */}
    <Scene n={10} annotations={[
      { tag: 'reveal', text: <span>Exploded technical drawings unfold via stroke-dash animation. Cools the temperature after the pullback.</span> },
      { tag: 'video', text: <span><b>Inline video chips</b> embedded inside copy lines (Opal move) — receipts, not claims.</span> },
      { tag: 'hover', text: <span>Each spec line expands to show source/partner on hover.</span> },
    ]} frame={
      <Frame label="Scene 10 · 19:15 · Estate spec sheet" dark height={320}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Eyebrow color="#c25d3a">04a — Spec sheet</Eyebrow>
          <Title size={22} italic dark>How the estate actually works.</Title>
          <Body dark size={11} style={{ marginTop: 6, maxWidth: 500 }}>Five engineered systems, sourced separately, tested independently. Receipts, not claims.</Body>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 16, marginTop: 14, height: 'calc(100% - 80px)' }}>
            <div style={{ border: '1px solid #c9b274', background: '#0a0805', position: 'relative', padding: 10 }}>
              <svg width="100%" height="100%" viewBox="0 0 320 240" preserveAspectRatio="xMidYMid meet">
                <rect x="20" y="30" width="70" height="50" fill="none" stroke="#c25d3a" strokeWidth="1.2" strokeDasharray="3 2"/>
                <line x1="90" y1="45" x2="140" y2="45" stroke="#c25d3a" strokeDasharray="2 2"/>
                <text x="145" y="49" fontSize="9" fontFamily="JetBrains Mono" fill="#c25d3a">SUBSTATION · 32 MW</text>
                <circle cx="55" cy="125" r="22" fill="none" stroke="#7a9cb8" strokeWidth="1.2"/>
                <line x1="77" y1="125" x2="140" y2="125" stroke="#7a9cb8" strokeDasharray="2 2"/>
                <text x="145" y="129" fontSize="9" fontFamily="JetBrains Mono" fill="#7a9cb8">WATER · 6,000 m³/d</text>
                <rect x="20" y="180" width="100" height="10" fill="none" stroke="#c9b274" strokeWidth="1"/>
                <rect x="20" y="190" width="100" height="6" fill="none" stroke="#c9b274" strokeWidth="0.8"/>
                <rect x="20" y="196" width="100" height="10" fill="none" stroke="#c9b274" strokeWidth="0.8"/>
                <line x1="120" y1="195" x2="145" y2="195" stroke="#c9b274" strokeDasharray="2 2"/>
                <text x="150" y="199" fontSize="9" fontFamily="JetBrains Mono" fill="#c9b274">ROAD · 48 km</text>
                <path d="M210,40 Q240,30 270,40 T310,30" fill="none" stroke="#8aa088" strokeWidth="1"/>
                <text x="210" y="60" fontSize="9" fontFamily="JetBrains Mono" fill="#8aa088">DRAINAGE · full grid</text>
                <circle cx="250" cy="130" r="4" fill="none" stroke="#e8dfc4"/>
                <circle cx="265" cy="145" r="4" fill="none" stroke="#e8dfc4"/>
                <circle cx="280" cy="125" r="4" fill="none" stroke="#e8dfc4"/>
                <text x="210" y="170" fontSize="9" fontFamily="JetBrains Mono" fill="#e8dfc4">CCTV · 240 NODES</text>
              </svg>
              <div className="wf-mono" style={{ position: 'absolute', bottom: 6, left: 10, fontSize: 8, letterSpacing: '0.15em', color: '#c9b274', opacity: 0.6 }}>EXPLODED · NOT TO SCALE</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Eyebrow color="#c9b274">Receipts</Eyebrow>
              {[
                { c: '#c25d3a', a: "We're not waiting", b: 'for the grid.', clip: 'substation ignites' },
                { c: '#7a9cb8', a: 'Treated and tested', b: 'daily, from day one.', clip: 'pH probe' },
                { c: '#c9b274', a: 'Paved', b: 'before a single home is sold.', clip: 'paver finishes' },
                { c: '#8aa088', a: 'Engineered', b: 'for Ogun rainfall.', clip: 'stormwater' },
              ].map((row, i) => (
                <div key={i} style={{ borderTop: '1px solid #c9b274', paddingTop: 7 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: 14, color: '#e8dfc4', lineHeight: 1.3 }}>
                    <span>{row.a}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: row.c, color: '#0a0805', padding: '2px 7px', fontFamily: "'JetBrains Mono', monospace", fontSize: 8, letterSpacing: '0.1em', textTransform: 'uppercase', fontStyle: 'normal' }}>▶ {row.clip}</span>
                    <span>{row.b}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <HandNote color="#c9b274" style={{ position: 'absolute', bottom: -8, left: 100, fontSize: 14 }}>Opal-style inline video chips inside sentences</HandNote>
        </div>
      </Frame>
    } />

    {/* 11 — Estate switches on */}
    <Scene n={11} annotations={[
      { tag: 'reveal', text: <span>Windows light up cluster by cluster as scroll passes precinct. Pure CSS, big payoff.</span> },
      { tag: 'counter', text: <span>The five spine numbers settle into final values like a Rolex tickover.</span> },
    ]} frame={
      <Frame label="Scene 11 · 19:30 · The estate switches on" dark height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'absolute', inset: 18, background: 'radial-gradient(ellipse at 50% 80%, #4a3a1a 0%, #1a1410 60%, #050608 100%)' }}>
            <Imgish dark label="Aerial · estate at night · windows lit cluster by cluster" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            {/* Lit-window grid overlay */}
            <div style={{ position: 'absolute', left: '20%', right: '20%', top: '30%', bottom: '40%', display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 4 }}>
              {Array.from({ length: 36 }).map((_, i) => (
                <div key={i} style={{
                  width: '100%', aspectRatio: '1', background: i < 22 ? '#c9b274' : 'transparent',
                  border: '1px solid ' + (i < 22 ? '#c9b274' : '#4a3a1a'), opacity: i < 22 ? 0.9 : 0.4
                }} />
              ))}
            </div>
            <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
              {[
                { v: '32 MW', l: 'Power' },
                { v: '6,000 m³', l: 'Water' },
                { v: '48 km', l: 'Roads' },
                { v: '99.9%', l: 'Uptime' },
                { v: '24/7', l: 'Security' },
              ].map((s,i)=>(
                <div key={i} style={{ borderTop: '1px solid #c9b274', paddingTop: 5 }}>
                  <div className="wf-display" style={{ fontSize: 18, fontStyle: 'italic', color: '#c9b274' }}>{s.v}</div>
                  <div className="wf-mono" style={{ fontSize: 8, letterSpacing: '0.12em', color: '#bdb59c', marginTop: 2, textTransform: 'uppercase' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* ACT V · The decision ─────────────────────────────── */}
    <div className="wf-mono" style={{ fontSize: 10, letterSpacing: '0.3em', color: '#c9b274', margin: '18px 0 8px 50px' }}>ACT V · THE DECISION</div>

    {/* 12 — Voices */}
    <Scene n={12} annotations={[
      { tag: 'reveal', text: <span>Camera pulls back further; residents appear with audio quote on hover.</span> },
      { tag: 'cursor', text: <span>Custom cursor becomes a play-arrow over portrait tiles.</span> },
    ]} frame={
      <Frame label="Scene 12 · 21:00 · First in line" dark height={260}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Eyebrow color="#c9b274">04 — First in line</Eyebrow>
          <Title size={22} italic dark>The first reservations.</Title>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 12 }}>
            {[
              { n: 'Adaeze', y: 'Reserving Block A' },
              { n: 'Tunde', y: 'Reserving Block B' },
              { n: 'Marcus', y: 'Reserving Block C' },
              { n: 'Ifeoma', y: 'Reserving Block A' },
            ].map((p, i) => (
              <div key={i}>
                <Imgish dark label={p.n + ' · portrait'} h={80} />
                <div style={{ marginTop: 6, fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.1em', color: '#c9b274' }}>
                  {p.n.toUpperCase()} · {p.y}
                </div>
                <Body dark size={10} style={{ marginTop: 4 }}>"Tap to hear what mornings here will feel like."</Body>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    } />

    {/* 13 — Partners */}
    <Scene n={13} annotations={[
      { tag: 'reveal', text: <span>Logo row fades in across one viewport. Quiet, no flourishes.</span> },
      { tag: 'hover', text: <span>Each tile expands on hover to show what the partner delivered on FGIP.</span> },
    ]} frame={
      <Frame label="Scene 13 · 22:00 · Who built this" dark height={220}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Eyebrow color="#c9b274">05 — Who built this</Eyebrow>
          <Title size={22} italic dark>Quietly serious partners.</Title>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8, marginTop: 20 }}>
            {[
              { n: 'Architect', sub: 'Adeyemi & Co.' },
              { n: 'EPC', sub: 'Lagos Civil' },
              { n: 'M&E', sub: 'Power & Water' },
              { n: 'Security', sub: 'Cordon Group' },
              { n: 'Finance', sub: 'Phase 1 lead' },
              { n: 'Govt.', sub: 'Ogun State' },
            ].map((p, i) => (
              <div key={i} style={{ aspectRatio: '1.4 / 1', border: '1px solid #c9b274', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 8, opacity: 0.9 }}>
                <div className="wf-mono" style={{ fontSize: 8, letterSpacing: '0.18em', color: '#c25d3a' }}>{p.n.toUpperCase()}</div>
                <div className="wf-display" style={{ fontSize: 13, fontStyle: 'italic', color: '#e8dfc4', marginTop: 4, lineHeight: 1.2 }}>{p.sub}</div>
              </div>
            ))}
          </div>
          <HandNote color="#c9b274" style={{ position: 'absolute', bottom: -6, right: 80, fontSize: 14 }}>Sequel-style "who's behind this" row</HandNote>
        </div>
      </Frame>
    } />

    {/* 14 — Allocation + Investor split */}
    <Scene n={14} annotations={[
      { tag: 'split', text: <span>Resident card + Investor card surface side-by-side, controlled by Tweaks audience.</span> },
      { tag: 'counter', text: <span>"PHASE 1 · 38% ALLOCATED" bar grows as the scene centres.</span> },
    ]} frame={
      <Frame label="Scene 14 · 22:30 · Today" dark height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 16, height: '100%' }}>
            <div>
              <Eyebrow color="#c25d3a">05 — Today</Eyebrow>
              <Title size={22} italic dark>Phase 1 is underway.</Title>
              <Body dark style={{ marginTop: 10 }}>
                500 residences. Infrastructure live in 2027. Allocation staged.
              </Body>
              <div style={{ marginTop: 14 }}>
                <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.15em', marginBottom: 4, color: '#c9b274' }}>PHASE 1 ALLOCATION</div>
                <div style={{ height: 8, background: '#c9b274', opacity: 0.18, position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, width: '38%', background: '#c25d3a' }} />
                </div>
                <div className="wf-mono" style={{ fontSize: 9, marginTop: 4, color: '#c25d3a' }}>38% ALLOCATED · 310 UNITS REMAIN</div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {(aud === 'resident' || aud === 'both') && (
                <div className="wf-box" style={{ padding: 12, background: '#1a1814', borderColor: '#c9b274' }}>
                  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.15em', color: '#c25d3a' }}>RESIDENT</div>
                  <Title size={17} italic dark style={{ marginTop: 4 }}>Reserve a home.</Title>
                  <Body dark size={10} style={{ marginTop: 4 }}>Terrace from ₦95M · Villa from ₦185M · Signature from ₦340M.</Body>
                  <div style={{ marginTop: 8, padding: '6px 14px', display: 'inline-block', background: '#c9b274', color: '#0e0d0b', fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}>Book a tour →</div>
                </div>
              )}
              {(aud === 'investor' || aud === 'both') && (
                <div className="wf-box" style={{ padding: 12, background: '#c9b274', color: '#0e0d0b', borderColor: '#c9b274' }}>
                  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.15em', color: '#c25d3a' }}>INVESTOR · PHASE 1</div>
                  <Title size={17} italic style={{ marginTop: 4, color: '#0e0d0b' }}>$184M funding opportunity.</Title>
                  <Body size={10} style={{ marginTop: 4, color: '#1a1814' }}>Phase 1 cost $285M · Total GDV $549M · Equity, debt, mezzanine tranches.</Body>
                  <div style={{ marginTop: 8, padding: '6px 14px', display: 'inline-block', background: '#0e0d0b', color: '#c9b274', fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase' }}>Request the deck →</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* CODA · Gates close ─────────────────────────────── */}
    <div className="wf-mono" style={{ fontSize: 10, letterSpacing: '0.3em', color: '#c9b274', margin: '18px 0 8px 50px' }}>CODA · GATES CLOSE</div>

    {/* 15 — Gates close, loop back to dawn */}
    <Scene n={15} annotations={[
      { tag: 'scrub', text: <span>Gates close in reverse — mirrors scene 02. Day-clock loops back to dawn.</span> },
      { tag: 'loop', text: <span>Final state holds; faint "scroll up to revisit" cue invites a second journey.</span> },
    ]} frame={
      <Frame label="Scene 15 · 05:42 · The gates close" dark height={260}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', display: 'grid', gridTemplateColumns: '2fr 1.2fr 2fr' }}>
            <div style={{ background: '#0a0805', position: 'relative' }}>
              <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 12, background: '#1a1814' }} />
            </div>
            <div style={{ position: 'relative', background: 'linear-gradient(180deg, #d8c4a4 0%, #f4dcb4 60%, #c8a874 100%)' }}>
              <Imgish dark label="Boulevard · pre-dawn" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            </div>
            <div style={{ background: '#0a0805', position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: '#1a1814' }} />
            </div>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 30px' }}>
              <Eyebrow color="#c9b274">Until next time</Eyebrow>
              <Title italic dark size={28} style={{ color: '#faf6ec' }}>The estate keeps a key for you.</Title>
              <div className="wf-mono" style={{ marginTop: 14, color: '#c9b274', opacity: 0.7, fontSize: 9, letterSpacing: '0.25em' }}>FGIP LEGACY · OGUN STATE · 1,500 RESIDENCES · $549M GDV</div>
            </div>
          </div>
          <HandNote color="#c9b274" rotate={1} style={{ position: 'absolute', bottom: -8, right: 80 }}>day loops · invite second read</HandNote>
        </div>
      </Frame>
    } />

    {/* FOOTER ─────────────────────────────── */}
    <div className="wf-mono" style={{ fontSize: 10, letterSpacing: '0.3em', color: '#c9b274', margin: '24px 0 8px 50px' }}>THE FOOTER</div>

    {/* 16 — Page footer (TCM-style) */}
    <Scene n={16} annotations={[
      { tag: 'static', text: <span>No motion. The page ends with quiet confidence \u2014 three columns, a stamp, a giant wordmark.</span> },
      { tag: 'wordmark', text: <span>Full-bleed <b>FGIP LEGACY</b> set as large as the viewport allows (Tom Carder move).</span> },
      { tag: 'stamp', text: <span>Hand-drawn corner registration marks frame a small <b>FGIP</b> stamp, top-right of the connect column.</span> },
    ]} frame={
      <Frame label="Scene 16 · The footer" dark height={420} style={{ background: '#0a0805' }}>
        <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>

          {/* Top tier — four columns */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr 1.1fr 0.7fr', gap: 28, paddingTop: 10, paddingBottom: 22, borderBottom: '1px solid #2a2520' }}>

            {/* Column 1 — brand statement + Speak-to-us */}
            <div>
              <Body dark size={11} style={{ maxWidth: 300, color: '#d8cfb6', lineHeight: 1.6 }}>
                FGIP Legacy will be a fully integrated luxury ecosystem on the Lagos Growth Corridor. We're building infrastructure before homes, allocation before advertisement, decades before seasons.
              </Body>
              <div style={{ marginTop: 18, display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: '#e8dfc4' }}>Speak to us</div>
                <div style={{ background: '#c25d3a', color: '#fff', width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>\u2192</div>
              </div>
            </div>

            {/* Column 2 — Navigation */}
            <div>
              <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.24em', color: '#8a8270', textTransform: 'uppercase' }}>Navigation</div>
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 7, alignItems: 'flex-start' }}>
                {['Estate', 'Homes', 'Story', 'Phase 1', 'Tour'].map((n,i)=>(
                  <div key={i} className="wf-display" style={{ fontSize: 19, fontStyle: 'italic', color: '#e8dfc4', borderBottom: '1px solid #c9b274', paddingBottom: 1 }}>{n}</div>
                ))}
              </div>
            </div>

            {/* Column 3 — Contact */}
            <div>
              <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.24em', color: '#8a8270', textTransform: 'uppercase' }}>Contact</div>
              <div style={{ marginTop: 16, fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontSize: 14, color: '#e8dfc4', borderBottom: '1px solid #c9b274', display: 'inline-block', paddingBottom: 1 }}>hello@fgiplegacy.com</div>
              <div style={{ marginTop: 12, fontFamily: 'Inter', fontSize: 10.5, color: '#bdb59c', lineHeight: 1.6 }}>
                Sales Pavilion<br/>FGIP Legacy Estate<br/>Ogun State, Nigeria
              </div>
              <div style={{ marginTop: 10, fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.12em', color: '#8a8270' }}>+234 (0) 1 \u00b7 by appointment</div>
            </div>

            {/* Column 4 — Connect + stamp */}
            <div style={{ position: 'relative' }}>
              <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.24em', color: '#8a8270', textTransform: 'uppercase' }}>Connect</div>
              <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                <div style={{ width: 32, height: 32, border: '1px solid #c9b274', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#e8dfc4' }}>IG</div>
                <div style={{ width: 32, height: 32, border: '1px solid #c9b274', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#e8dfc4' }}>in</div>
                <div style={{ width: 32, height: 32, border: '1px solid #c9b274', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#e8dfc4' }}>X</div>
              </div>
              {/* Hand stamp with corner brackets */}
              <div style={{ position: 'absolute', right: 0, top: 50, transform: 'rotate(-3deg)' }}>
                <svg width="90" height="60" viewBox="0 0 110 70">
                  <path d="M3,18 L3,3 L18,3" stroke="#c25d3a" strokeWidth="0.9" fill="none"/>
                  <path d="M92,3 L107,3 L107,18" stroke="#c25d3a" strokeWidth="0.9" fill="none"/>
                  <path d="M3,52 L3,67 L18,67" stroke="#c25d3a" strokeWidth="0.9" fill="none"/>
                  <path d="M92,67 L107,67 L107,52" stroke="#c25d3a" strokeWidth="0.9" fill="none"/>
                  <text x="55" y="44" fontFamily="Caveat" fontSize="26" fill="#c25d3a" textAnchor="middle" fontWeight="700">FGIP</text>
                </svg>
              </div>
            </div>
          </div>

          {/* Legal row */}
          <div style={{ paddingTop: 14, paddingBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14, fontFamily: "'JetBrains Mono', monospace", fontSize: 9, letterSpacing: '0.16em', color: '#8a8270', textTransform: 'uppercase', borderBottom: '1px solid #2a2520' }}>
            <div>\u00a9 2026 FGIP Legacy. All rights reserved.</div>
            <div style={{ display: 'flex', gap: 22 }}>
              <span>Privacy Policy</span>
              <span>Terms</span>
              <span>Cookie Policy</span>
              <span>Investor Relations</span>
            </div>
          </div>

          {/* GIANT WORDMARK */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', overflow: 'hidden', paddingTop: 8 }}>
            <div style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontWeight: 600,
              fontSize: 'clamp(80px, 14vw, 180px)',
              lineHeight: 0.85,
              letterSpacing: '-0.025em',
              color: '#e8dfc4',
              whiteSpace: 'nowrap',
              width: '100%',
              textAlign: 'center',
              transform: 'translateY(12%)'
            }}>FGIP&nbsp;LEGACY.</div>
          </div>

          <HandNote color="#c9b274" style={{ position: 'absolute', bottom: -10, left: 80, fontSize: 14 }}>TCM-style giant wordmark anchors the page</HandNote>
        </div>
      </Frame>
    } />

  </div>
  );
};

window.D4 = D4;
