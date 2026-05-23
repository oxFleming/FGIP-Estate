// Direction 1 — "The Arrival"
// Editorial luxury aesthetic. Scroll narrative: corridor → gates →
// drive → reveal → vision → infrastructure spine → masterplan → villas
// → amenities → invitation. The site is staged like turning the pages
// of a private investment brochure that becomes a home.

const D1 = () => {
  const aud = useAudience();
  return (
  <div style={{ padding: '20px 20px 60px', background: '#faf6ec', minHeight: '100%' }}>
    <NavBar brand="FGIP&nbsp;LEGACY" />

    {/* 01 — Hero: closed gates, wordmark */}
    <Scene n={1} annotations={[
      { tag: 'pin', text: <span>Section <b>pinned</b> for 100vh. Wordmark letters drift on cursor.</span> },
      { tag: 'parallax', text: <span>Iron-gate foreground at <b>1.0×</b>, sky behind at <b>0.4×</b>.</span> },
      { tag: 'scrub', text: <span>Gates split open along the centre seam as the user scrolls.</span> },
    ]} frame={
      <Frame label="Scene 01 · Approach" height={360}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', background: '#d8d2c4' }}>
            <Imgish label="Wrought-iron gates · palm horizon" h={210} style={{ border: 'none', height: '100%', position: 'absolute', inset: 0 }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 18 }}>
              <Eyebrow color="#faf6ec">Ogun State · Lagos Growth Corridor</Eyebrow>
              <div style={{ textAlign: 'center' }}>
                <Title size={42} italic style={{ color: '#faf6ec', letterSpacing: '0.18em' }}>FGIP&nbsp;&nbsp;LEGACY</Title>
                <div className="wf-mono" style={{ color: '#faf6ec', fontSize: 9, letterSpacing: '0.3em', marginTop: 8, opacity: 0.8 }}>— A FULLY INTEGRATED LUXURY ECOSYSTEM —</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', color: '#faf6ec' }}>
                <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.18em' }}>scroll to enter ↓</div>
                <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.18em' }}>01 / 10</div>
              </div>
            </div>
          </div>
        </div>
        <HandNote style={{ position: 'absolute', bottom: -8, right: 90 }}>letters track cursor →</HandNote>
      </Frame>
    } />

    {/* 02 — Gates open, road appears */}
    <Scene n={2} annotations={[
      { tag: 'scrub', text: <span>Gate halves slide L/R, reassembling the wordmark at centre.</span> },
      { tag: 'reveal', text: <span>Palm-lined boulevard fades in from black at 60% scroll progress.</span> },
    ]} frame={
      <Frame label="Scene 02 · The Threshold" height={260}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', display: 'grid', gridTemplateColumns: '1fr 2fr 1fr' }}>
            <div style={{ background: '#2a2823', position: 'relative' }}>
              <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: 12, background: '#1a1814' }} />
            </div>
            <Imgish label="Palm boulevard · vanishing point" h={'100%'} style={{ height: '100%' }} />
            <div style={{ background: '#2a2823', position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: '#1a1814' }} />
            </div>
            <HandNote color="#c25d3a" style={{ position: 'absolute', top: 8, left: 8 }}>gate L ←</HandNote>
            <HandNote color="#c25d3a" style={{ position: 'absolute', top: 8, right: 8 }}>→ gate R</HandNote>
            <div style={{ position: 'absolute', bottom: 14, left: 0, right: 0, textAlign: 'center' }}>
              <Title size={28} italic style={{ color: '#faf6ec' }}>FGIP Legacy</Title>
              <div className="wf-mono" style={{ color: '#faf6ec', opacity: 0.7, fontSize: 9, letterSpacing: '0.25em', marginTop: 4 }}>1,500 RESIDENCES · ONE INTEGRATED ECOSYSTEM</div>
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* 03 — Driving through the boulevard */}
    <Scene n={3} annotations={[
      { tag: 'parallax', text: <span>Three depth layers — far palms, mid trees, close trunks — different speeds.</span> },
      { tag: 'pin', text: <span>Pinned 200vh. Subtle camera shake on a sine wave for realism.</span> },
      { tag: 'text', text: <span>One line of copy per 50vh, word-stagger fade-in.</span> },
    ]} frame={
      <Frame label="Scene 03 · The Drive" height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'relative', height: '100%', background: 'linear-gradient(180deg, #c8b894 0%, #98a484 100%)' }}>
            <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, transparent 0 24px, rgba(42,40,35,0.15) 24px 28px)' }} />
            <div style={{ position: 'absolute', bottom: 20, left: 0, right: 0, display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end' }}>
              {[60,40,55,35,50,30,45,50,40,55].map((h,i) => (
                <div key={i} style={{ width: 8, height: h, background: '#2a2823', clipPath: 'polygon(50% 0, 0 100%, 100% 100%)' }} />
              ))}
            </div>
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 50, background: '#3a3528' }} />
            <div style={{ position: 'absolute', top: '28%', left: 0, right: 0, textAlign: 'center', padding: '0 40px' }}>
              <div className="wf-display" style={{ fontSize: 18, fontStyle: 'italic', color: '#1c1a17', maxWidth: 360, margin: '0 auto', lineHeight: 1.3 }}>
                "Forty minutes from Lekki. A different country once the gates close behind you."
              </div>
            </div>
            <HandNote color="#c25d3a" style={{ position: 'absolute', top: 6, left: 8, fontSize: 14 }}>3 depth layers, different speeds</HandNote>
          </div>
        </div>
      </Frame>
    } />

    {/* 04 — The Reveal */}
    <Scene n={4} annotations={[
      { tag: 'mask', text: <span>Trees part — a <b>circular mask</b> grows from centre to fullscreen.</span> },
      { tag: 'pin', text: <span>Estate vista <b>holds</b> for two scroll-screens before next scene.</span> },
    ]} frame={
      <Frame label="Scene 04 · The Reveal" height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Imgish label="Estate vista · clubhouse · lagoon" h={'100%'} style={{ height: '100%' }} />
          <div style={{ position: 'absolute', top: 22, right: 22, textAlign: 'right' }}>
            <Eyebrow color="#faf6ec">Chapter One</Eyebrow>
            <Title size={32} italic style={{ color: '#faf6ec' }}>A city built for one community.</Title>
          </div>
          <HandNote style={{ position: 'absolute', bottom: -6, left: 100 }}>circle-mask reveal from centre</HandNote>
        </div>
      </Frame>
    } />

    {/* 05 — Vision */}
    <Scene n={5} annotations={[
      { tag: 'sticky', text: <span>Left column <b>pins</b> while right column scrolls past with paragraphs + insets.</span> },
      { tag: 'text', text: <span>Pull-quote scales from 60% as it reaches mid-viewport.</span> },
    ]} frame={
      <Frame label="Scene 05 · The Vision" height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 18, height: '100%' }}>
            <div style={{ position: 'relative' }}>
              <Eyebrow>02 — The Vision</Eyebrow>
              <Title size={24} italic>Luxury, lifted by infrastructure that actually works.</Title>
              <Body style={{ marginTop: 12 }}>
                FGIP Legacy is a 1,500-unit residential ecosystem on the Lagos Growth Corridor — designed from the ground up to be self-sustaining. Independent power. Independent water. Roads, drainage, fibre, security: all in place before the first family moves in.
              </Body>
              <HandNote color="#4a5034" rotate={1} style={{ position: 'absolute', bottom: 0, fontSize: 14 }}>← pinned while right scrolls</HandNote>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Imgish label="Renders · estate aerial overview" h={100} />
              <div className="wf-display" style={{ fontSize: 19, fontStyle: 'italic', textAlign: 'center', padding: '8px 0', borderTop: '1px solid #2a2823', borderBottom: '1px solid #2a2823', lineHeight: 1.3 }}>
                "We're not waiting for the grid. We're building our own."
              </div>
              <Imgish label="Site under construction · 2026" h={80} />
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* 06 — NEW: Infrastructure spine */}
    <Scene n={6} annotations={[
      { tag: 'horiz', text: <span>Scroll turns horizontal. Five infrastructure pillars pass like train cars.</span> },
      { tag: 'counter', text: <span>Numbers (MW, m³/day, km of road, % uptime) animate in as each pillar centres.</span> },
    ]} frame={
      <Frame label="Scene 06 · The Spine" height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Eyebrow>03 — Infrastructure</Eyebrow>
          <Title size={20} italic>The five systems that make the estate run.</Title>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8, marginTop: 14, height: 'calc(100% - 80px)' }}>
            {[
              { i: '01', n: 'Power', v: '32 MW', l: 'Independent generation, 99.9% uptime' },
              { i: '02', n: 'Water', v: '6,000 m³/d', l: 'Treated, reticulated, metered' },
              { i: '03', n: 'Roads', v: '48 km', l: 'Tarred, drained, lit' },
              { i: '04', n: 'Drainage', v: 'Full grid', l: 'Engineered for Ogun rainfall' },
              { i: '05', n: 'Security', v: '24 / 7', l: 'Perimeter + patrol + CCTV' },
            ].map((p, i) => (
              <div key={i} className="wf-box" style={{ padding: 8, background: '#fff8e8', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.15em', color: '#c25d3a' }}>{p.i}</div>
                  <Title size={15} italic style={{ marginTop: 2 }}>{p.n}</Title>
                </div>
                <div>
                  <div className="wf-display" style={{ fontSize: 20, fontStyle: 'italic' }}>{p.v}</div>
                  <Body size={9} style={{ marginTop: 2 }}>{p.l}</Body>
                </div>
              </div>
            ))}
          </div>
          <HandNote color="#c25d3a" style={{ position: 'absolute', bottom: -6, right: 100, fontSize: 14 }}>this is the page's killer slide</HandNote>
        </div>
      </Frame>
    } />

    {/* 07 — Masterplan */}
    <Scene n={7} annotations={[
      { tag: 'scrub', text: <span>Hand-drawn masterplan fills in stroke-by-stroke as scroll progresses.</span> },
      { tag: 'hover', text: <span>Numbered pins reveal phase cards on hover (Phase 1 vs full build).</span> },
    ]} frame={
      <Frame label="Scene 07 · The Masterplan" height={290}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px', gap: 18, height: '100%' }}>
            <div style={{ position: 'relative', border: '1px solid #2a2823', background: '#efe8d8' }}>
              <svg width="100%" height="100%" viewBox="0 0 300 200" style={{ position: 'absolute', inset: 0 }}>
                <path d="M30,180 C80,140 120,120 160,140 S260,160 280,100 S240,30 180,40 S100,30 60,80 S20,160 30,180 Z" fill="none" stroke="#2a2823" strokeWidth="1" strokeDasharray="3 2"/>
                <path d="M50,160 Q120,100 200,90 T280,70" fill="none" stroke="#c25d3a" strokeWidth="1.5"/>
                {/* Phase 1 cluster */}
                <rect x="70" y="120" width="60" height="50" fill="none" stroke="#c25d3a" strokeWidth="1.2" strokeDasharray="2 2"/>
                <text x="74" y="118" fontSize="8" fontFamily="JetBrains Mono" fill="#c25d3a">PHASE 1</text>
                {[[80,140],[100,135],[120,145],[90,158],[110,160]].map(([x,y],i)=>(
                  <rect key={i} x={x-2} y={y-2} width="4" height="4" fill="#c25d3a"/>
                ))}
                {/* Remainder */}
                {[[170,80],[200,75],[230,85],[160,100],[200,105],[240,110],[180,130]].map(([x,y],i)=>(
                  <rect key={i} x={x-2} y={y-2} width="4" height="4" fill="#2a2823" opacity="0.4"/>
                ))}
                <circle cx="160" cy="60" r="6" fill="#c25d3a"/>
                <text x="172" y="64" fontSize="9" fontFamily="JetBrains Mono">CLUBHOUSE</text>
              </svg>
              <HandNote color="#c25d3a" rotate={-3} style={{ position: 'absolute', bottom: 6, left: 8, fontSize: 14 }}>strokes draw on scroll</HandNote>
            </div>
            <div>
              <Eyebrow>04 — Masterplan</Eyebrow>
              <Title size={18} italic>1,500 units. Five precincts. Phased delivery.</Title>
              <div style={{ marginTop: 8, fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.08em', lineHeight: 1.9 }}>
                <span style={{ color: '#c25d3a' }}>●</span> Phase 1 · 500 units<br/>
                <span style={{ opacity: 0.5 }}>○</span> Phase 2 · 600 units<br/>
                <span style={{ opacity: 0.5 }}>○</span> Phase 3 · 400 units<br/>
                ─ Clubhouse · Schools<br/>
                ─ Commercial spine
              </div>
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* 08 — Villas */}
    <Scene n={8} annotations={[
      { tag: 'horiz', text: <span>Vertical scroll <b>becomes horizontal</b>. Three home types slide L→R.</span> },
      { tag: 'pin', text: <span>Pinned 3× scene height; progress bar at viewport bottom.</span> },
    ]} frame={
      <Frame label="Scene 08 · Three Homes" height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ height: '100%', display: 'flex', gap: 10 }}>
            {[
              { name: 'Terrace', sub: '3 BR · 220 m²', tone: 'Entry tier · Phase 1' },
              { name: 'Detached Villa', sub: '4 BR · 360 m²', tone: 'Private garden · pool option' },
              { name: 'Signature Estate', sub: '5–6 BR · 560 m²', tone: 'Lagoon-front · concierge' },
            ].map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <Imgish label={v.name} h={140} />
                <div style={{ marginTop: 4 }}>
                  <Eyebrow color="#4a5034">{String(i+1).padStart(2,'0')}</Eyebrow>
                  <div className="wf-display" style={{ fontSize: 17, fontStyle: 'italic' }}>{v.name}</div>
                  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.1em', marginTop: 2 }}>{v.sub}</div>
                  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.06em', opacity: 0.6, marginTop: 2 }}>— {v.tone}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ position: 'absolute', bottom: 6, left: 22, right: 22, height: 2, background: '#2a2823', opacity: 0.2 }}>
            <div style={{ width: '33%', height: '100%', background: '#c25d3a' }} />
          </div>
        </div>
      </Frame>
    } />

    {/* 09 — Amenities */}
    <Scene n={9} annotations={[
      { tag: 'sticky', text: <span>Chapter sticker <b>"The Sanctuary"</b> sticks to viewport top across sub-scenes.</span> },
      { tag: 'reveal', text: <span>Each amenity tile fades + lifts as it enters viewport (stagger 0.08s).</span> },
    ]} frame={
      <Frame label="Scene 09 · The Sanctuary" height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'sticky', top: 0, marginBottom: 10 }}>
            <span className="chapter-sticker">Chapter Six · The Sanctuary</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: 8 }}>
            <Imgish label="Clubhouse" h={80} />
            <Imgish label="Spa & wellness" h={80} />
            <Imgish label="Resort pools" h={80} />
            <Imgish label="School (K–12)" h={80} />
            <Imgish label="Retail + dining" h={80} />
            <Imgish label="Lagoon access" h={80} />
          </div>
        </div>
      </Frame>
    } />

    {/* 10 — Closing CTA, audience-conditional */}
    <Scene n={10} annotations={[
      { tag: 'reveal', text: <span>Type animates in word-by-word; gates close on final scroll (mirrors opening).</span> },
      { tag: 'split', text: <span>Two doors: <b>Reserve a residence</b> (resident) and <b>Phase 1 funding deck</b> (investor).</span> },
    ]} frame={
      <Frame label="Scene 10 · The Invitation" height={280} dark>
        <div className="viewport-frame" style={{ height: '100%', borderColor: '#c9b274' }}>
          <div style={{ position: 'relative', height: '100%', background: '#0e0d0b' }}>
            <Imgish dark label="Estate at night · clubhouse lit" h={'100%'} style={{ height: '100%' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px' }}>
              <Eyebrow color="#c9b274">By appointment</Eyebrow>
              <Title size={28} italic dark>Come and see what we're building.</Title>
              <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
                {(aud === 'resident' || aud === 'both') && (
                  <div style={{ padding: '8px 18px', background: '#c9b274', color: '#0e0d0b', fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase' }}>Reserve a residence</div>
                )}
                {(aud === 'investor' || aud === 'both') && (
                  <div style={{ padding: '8px 18px', border: '1px solid #c9b274', color: '#c9b274', fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase' }}>Phase 1 · $184M opportunity</div>
                )}
                {aud === 'both' && (
                  <div style={{ padding: '8px 18px', border: '1px dashed #c9b274', color: '#c9b274', fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.18em', textTransform: 'uppercase' }}>Brochure · pdf</div>
                )}
              </div>
              <div className="wf-mono" style={{ marginTop: 18, color: '#c9b274', opacity: 0.6, fontSize: 9, letterSpacing: '0.2em' }}>FGIP LEGACY · OGUN STATE · 1,500 RESIDENCES · $549M GDV</div>
            </div>
          </div>
        </div>
      </Frame>
    } />

  </div>
  );
};

window.D1 = D1;
