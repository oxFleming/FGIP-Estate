// Direction 2 — "A Day at FGIP"
// Cinematic dark aesthetic. Same vista, time-of-day shifts across the
// page: dawn → morning → noon → golden hour → dusk → night. The estate
// reveals different rituals at each hour, plus a single dark scene
// dedicated to the infrastructure that powers it all. Scroll-scrubbed
// image sequence is the central technique.

const D2 = () => {
  const aud = useAudience();
  return (
  <div style={{ padding: '20px 20px 60px', background: '#0e0d0b', color: '#e8dfc4', minHeight: '100%' }}>
    <NavBar brand="FGIP" dark />

    {/* 01 — DAWN */}
    <Scene n={1} annotations={[
      { tag: 'scrub', text: <span>Fixed camera; 240-frame <b>image sequence</b> drives dawn → night across the page.</span> },
      { tag: 'pin', text: <span>Hero pinned the full first viewport; mist drifts over the lagoon.</span> },
    ]} frame={
      <Frame label="Scene 01 · 05:42 · First light" dark height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div className="estate-sketch dawn" style={{ position: 'absolute', inset: 18 }}>
            <Imgish dark label="Estate at dawn · mist · lagoon" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 20 }}>
              <Eyebrow color="#0e0d0b">Ogun State · Lagos Corridor</Eyebrow>
              <div>
                <Title size={36} italic style={{ color: '#0e0d0b' }}>A day inside the estate.</Title>
                <div className="wf-mono" style={{ color: '#0e0d0b', fontSize: 9, letterSpacing: '0.25em', marginTop: 8 }}>SCROLL FOR ONE COMPLETE DAY</div>
              </div>
            </div>
          </div>
          <HandNote color="#c9b274" style={{ position: 'absolute', top: -4, right: 90 }}>scroll changes the time of day</HandNote>
        </div>
      </Frame>
    } />

    {/* 02 — MORNING */}
    <Scene n={2} annotations={[
      { tag: 'scrub', text: <span>Sky lifts to gold; lagoon reflection brightens. Image sequence advances ~30 frames.</span> },
      { tag: 'text', text: <span>Tiny clock pinned top-left updates 05:42 → 07:18 as scroll progresses.</span> },
    ]} frame={
      <Frame label="Scene 02 · 07:18 · The morning" dark height={260}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <Imgish dark label="Lagoon · morning sun · paddle" h={'100%'} style={{ height: '100%' }} />
          <div style={{ position: 'absolute', top: 16, left: 16, fontFamily: 'JetBrains Mono', fontSize: 11, letterSpacing: '0.2em', color: '#c9b274' }}>07:18</div>
          <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            <div className="wf-display" style={{ fontSize: 22, fontStyle: 'italic', color: '#e8dfc4' }}>"Mornings on the lagoon, before the Lekki–Epe even wakes up."</div>
            <Body dark style={{ alignSelf: 'end' }}>— A morning at FGIP, in 2027.</Body>
          </div>
        </div>
      </Frame>
    } />

    {/* 03 — MIDDAY · Amenities */}
    <Scene n={3} annotations={[
      { tag: 'split', text: <span>Layout splits — left half cinematic; right half introduces <b>amenities</b>.</span> },
      { tag: 'reveal', text: <span>Each amenity slides in from right with 0.1s stagger.</span> },
    ]} frame={
      <Frame label="Scene 03 · 12:04 · The day" dark height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 12, height: '100%' }}>
            <Imgish dark label="Pool deck · clubhouse · midday" h={'100%'} style={{ height: '100%' }} />
            <div>
              <Eyebrow color="#c9b274">12:04 · The day</Eyebrow>
              <Title size={20} italic dark>A clubhouse, a school, three pools — all twelve minutes from your door.</Title>
              <div style={{ marginTop: 14, fontFamily: 'JetBrains Mono', fontSize: 9, letterSpacing: '0.1em', lineHeight: 2, color: '#c9b274' }}>
                ─ Resort pool · 50m<br/>─ Family pool<br/>─ Spa & gym<br/>─ K–12 school<br/>─ Retail spine<br/>─ Lagoon walk
              </div>
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* 04 — INFRASTRUCTURE (dedicated dark scene) */}
    <Scene n={4} annotations={[
      { tag: 'reveal', text: <span>The estate "lights up" — independent power scene. Numbers ignite as scroll passes.</span> },
      { tag: 'pin', text: <span>Pinned full screen. Background is the substation + grid, lit progressively.</span> },
    ]} frame={
      <Frame label="Scene 04 · 18:00 · The estate switches on" dark height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'absolute', inset: 18, background: 'radial-gradient(ellipse at 50% 80%, #4a3a1a 0%, #1a1410 60%, #050608 100%)' }}>
            <Imgish dark label="Substation · pylons · lit windows" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            <div style={{ position: 'absolute', inset: 0, padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <Eyebrow color="#c9b274">06 — The infrastructure</Eyebrow>
                <Title size={26} italic dark style={{ maxWidth: 480 }}>The grid blinks. The estate doesn't.</Title>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                {[
                  { v: '32 MW', l: 'Independent power' },
                  { v: '6,000 m³', l: 'Water · daily' },
                  { v: '48 km', l: 'Roads, lit + drained' },
                  { v: '99.9%', l: 'Uptime target' },
                  { v: '24/7', l: 'Security cordon' },
                ].map((s,i)=>(
                  <div key={i} style={{ borderTop: '1px solid #c9b274', paddingTop: 6 }}>
                    <div className="wf-display" style={{ fontSize: 22, fontStyle: 'italic', color: '#c9b274' }}>{s.v}</div>
                    <div className="wf-mono" style={{ fontSize: 8, letterSpacing: '0.12em', color: '#bdb59c', marginTop: 4, textTransform: 'uppercase' }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <HandNote color="#c9b274" style={{ position: 'absolute', bottom: -8, left: 80, fontSize: 14 }}>windows light up cluster by cluster as you scroll</HandNote>
        </div>
      </Frame>
    } />

    {/* 05 — GOLDEN HOUR */}
    <Scene n={5} annotations={[
      { tag: 'scrub', text: <span>Sky pushes orange. Long shadows. Silhouettes walk on parallax.</span> },
      { tag: 'pin', text: <span>Pull-quote pinned centre while photo behind slowly zooms 1.0× → 1.15×.</span> },
    ]} frame={
      <Frame label="Scene 05 · 19:11 · Golden hour" dark height={260}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'absolute', inset: 18, background: 'linear-gradient(180deg, #d97a3a 0%, #8a4a2a 50%, #3a2818 100%)' }}>
            <Imgish dark label="Boulevard · long shadows · couples" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 40px' }}>
              <div className="wf-display" style={{ fontSize: 24, fontStyle: 'italic', color: '#faf6ec', maxWidth: 460, lineHeight: 1.3 }}>
                "FGIP will be the first place in Lagos where the day actually ends."
              </div>
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* 06 — DUSK · Villa cards */}
    <Scene n={6} annotations={[
      { tag: 'horiz', text: <span>Page goes horizontal — three home types pass like a film reel.</span> },
      { tag: 'parallax', text: <span>Each card layers porch foreground + landscape background at different speeds.</span> },
    ]} frame={
      <Frame label="Scene 06 · 20:30 · Coming home" dark height={300}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ display: 'flex', gap: 10, height: '100%' }}>
            {[
              { name: 'Terrace', m: '220 m²' },
              { name: 'Detached Villa', m: '360 m²' },
              { name: 'Signature Estate', m: '560 m²' },
            ].map((v,i) => (
              <div key={i} style={{ flex: 1, position: 'relative' }}>
                <Imgish dark label={v.name + ' · dusk lit'} h={'100%'} style={{ height: '100%' }} />
                <div style={{ position: 'absolute', left: 12, bottom: 12, right: 12 }}>
                  <Eyebrow color="#c9b274">{String(i+1).padStart(2,'0')} · {v.m}</Eyebrow>
                  <Title italic dark size={18}>{v.name}</Title>
                </div>
              </div>
            ))}
          </div>
          <HandNote color="#c9b274" style={{ position: 'absolute', bottom: -4, left: 80 }}>card hover → ambient sound preview</HandNote>
        </div>
      </Frame>
    } />

    {/* 07 — NIGHT · stats */}
    <Scene n={7} annotations={[
      { tag: 'reveal', text: <span>Stars fade in across a long scroll; constellations drawn stroke-by-stroke.</span> },
      { tag: 'counter', text: <span>Stats count up — signals after the long story.</span> },
    ]} frame={
      <Frame label="Scene 07 · 22:47 · The estate sleeps" dark height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'absolute', inset: 18, background: 'radial-gradient(ellipse at 30% 30%, #2a2438 0%, #050608 60%, #000 100%)' }}>
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={i} style={{
                position: 'absolute',
                left: `${(i * 37) % 100}%`,
                top: `${(i * 71) % 100}%`,
                width: 2, height: 2, background: '#e8dfc4', borderRadius: '50%', opacity: 0.4 + (i % 3) * 0.2
              }} />
            ))}
            <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', alignContent: 'center', padding: '0 30px', gap: 20 }}>
              {[
                { n: '1,500', l: 'residences' },
                { n: '$549M', l: 'GDV' },
                { n: '5', l: 'precincts' },
                { n: '40 min', l: 'to Lekki' },
              ].map((s,i) => (
                <div key={i} style={{ textAlign: 'center', color: '#c9b274' }}>
                  <div className="wf-display" style={{ fontSize: 32, fontStyle: 'italic' }}>{s.n}</div>
                  <div className="wf-mono" style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: 4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Frame>
    } />

    {/* 08 — Closing CTA before dawn */}
    <Scene n={8} annotations={[
      { tag: 'loop', text: <span>Final frame loops back to dawn — second journey invited.</span> },
      { tag: 'split', text: <span>Resident lead + Investor lead split, set by Tweaks panel.</span> },
    ]} frame={
      <Frame label="Scene 08 · 04:11 · Before light" dark height={280}>
        <div className="viewport-frame" style={{ height: '100%' }}>
          <div style={{ position: 'absolute', inset: 18, background: 'linear-gradient(180deg, #1a1a2a 0%, #2a2438 50%, #4a3a3a 100%)' }}>
            <Imgish dark label="Pre-dawn · estate silhouette" h={'100%'} style={{ height: '100%', background: 'transparent' }} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px', textAlign: 'center' }}>
              <Eyebrow color="#c9b274">The full story takes a day</Eyebrow>
              <Title size={28} italic dark>Spend one with us.</Title>
              <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap', justifyContent: 'center' }}>
                {(aud === 'resident' || aud === 'both') && (
                  <div style={{ padding: '8px 18px', background: '#c9b274', color: '#0e0d0b', fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Book a private tour</div>
                )}
                {(aud === 'investor' || aud === 'both') && (
                  <div style={{ padding: '8px 18px', border: '1px solid #c9b274', color: '#c9b274', fontFamily: 'JetBrains Mono', fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Phase 1 · $184M deck</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Frame>
    } />

  </div>
  );
};

window.D2 = D2;
