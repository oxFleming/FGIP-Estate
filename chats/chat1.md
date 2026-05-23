# Luxury Estate Landing

_Started 2026-05-23 08:22 UTC_

---

## User

Let's design a wireframe for a website for a luxury gated community. I want to use parallax and GSAP effects, that use an immersive scroll effect to take the web visitor through the website. For now, we're working on the landing page.

The landing page should not just be like a typical website, I want it to use the parallax and gsap scroll effect to tell a story and showcase features of the estate, maximizing media and copy.

First let

## Assistant

_[tool: questions_v2]_

It looks like your message cut off at "First let" — I'll assume you wanted to start with some questions before I dive in. Here are the things I'd want to nail down before sketching wireframes for the FGIP Estate landing page:

## User

Questions timed out; go with defaults

## Assistant

_[tool: list_files]_

_[tool: update_todos]_

_[tool: copy_starter_component]_

_[tool: copy_starter_component]_

The design system directory is empty, so I'll commit to a clean wireframe aesthetic. I'll explore 3 narrative directions side-by-side as scrollytelling filmstrips — each shows the FULL story arc the visitor experiences when scrolling, with annotations calling out the GSAP/parallax technique for every scene.

Let me get started.

_[tool: grep]_

_[tool: write_file]_

_[tool: write_file]_

Now let me build the wireframes. I'll create the main HTML file and split the three direction components into separate JSX files to keep them manageable.

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: update_todos]_

_[tool: write_file]_

Great context — that changes the narrative substantially. This is a brand-new, infrastructure-led mega-development in Nigeria, not a quiet legacy estate. Let me rebuild the copy across all three directions to reflect FGIP's real story: scale (1,500 units), ambition, the self-sustaining ecosystem (independent power/water/roads/drainage/security), Ogun State / Lagos corridor positioning, and the dual audience (residents + Phase 1 investors).

_[tool: str_replace_edit]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Three wireframe directions for the FGIP Legacy landing page, side-by-side on a pan/zoom canvas. Each one is a tall filmstrip showing the **full scroll narrative**, with orange annotations calling out the GSAP/parallax technique driving every scene.

**A · The Arrival** — gates open → palm boulevard → estate reveal → vision → **infrastructure spine** → masterplan (Phase 1 in orange) → three homes → amenities → resident/investor split.

**B · A Day at FGIP** — same vista, time-of-day shifts via scroll-scrubbed image sequence: dawn → morning → midday → **the night the estate switches on (32 MW, 99.9% uptime)** → golden hour → dusk villa reel → stats under stars → pre-dawn CTA.

**C · Sky to Stone** — descends from altitude 6,000m over Ogun State → masterplan → one villa → into a room → details (one of which is a meter, subtle infra cue) → **pull back through the wall to reveal the spine** → resident voices → Phase 1 allocation + $184M investor card.

**Tweaks** (bottom-right):
- Toggle GSAP annotations on/off — view the wireframes "clean"
- Audience emphasis: Resident / Both / Investor — the final scene of every direction adapts (Reserve a home vs. Phase 1 deck)

**Next, useful asks:**
- Want me to pick one direction and build it out as an actual scrolling GSAP prototype?
- Should the investor track be a separate sub-page rather than woven in?
- Any specific amenity list, pricing, or imagery you want reflected in the copy?

## User

let's say I wanted to add some 3D elements, or animations, what suggestions would you have? On the story, and also the type of elements I should introduce? I want the landing page to also feel cinematic and immersive, but not overdone. I want a beautiful balance

## Assistant

Here's how I'd think about it — the trick with luxury real estate is that 3D and motion should feel like **production design** (atmospheric, supportive), not like a tech demo. A few principles, then specific suggestions tied to your three directions.

## The balance principles

1. **Motion serves orientation, not decoration.** Every animation should help the user understand *where they are in the story* — what time, what altitude, what scale, what season. If a motion doesn't answer one of those questions, cut it.
2. **One "hero" 3D moment per page.** Not five. The eye remembers the one. Everything else is supporting parallax + scroll-scrubbed video + CSS transforms.
3. **Cinematography rules over UI rules.** Slow. Long holds. The camera moves once, then rests. Avoid the SaaS habit of one micro-interaction per element — luxury reads as restraint.
4. **Black is your friend.** Fade-to-black between chapters is "free" cinematography. The estate should feel like it has chapters, not sections.
5. **Materiality > geometry.** A perfectly-rendered marble surface or a soft fabric drape does more for "luxury" than a 3D building model. Texture, light, depth-of-field — that's where the budget should go.

## What to introduce (matched to your story)

### The hero 3D moment — pick one of these

**Option 1 — Cinematic masterplan (works for direction A or C).** A real 3D model of the estate that the user "flies through" on scroll. Not a clickable map — a *pre-rendered camera path* exported from Blender/Cinema 4D as a 240-frame image sequence or a short looping MP4 that scroll-scrubs frame-by-frame. The viewer feels like they're flying over the estate, but it's just images. Cheap to ship, looks like a $300k film.

**Option 2 — Day-to-night skybox (direction B).** A single 3D scene of the estate rendered at 24 times of day, scrubbed by scroll. Same camera, same composition, only the light changes. This is the *most* cinematic and the *least* technically expensive — it's just an image sequence.

**Option 3 — The Spine as a physical object (any direction).** Model the infrastructure stack as five glowing horizontal "rails" — power, water, road, drainage, security — running through a translucent terrain. Camera dollies along them. This is the one place a real `react-three-fiber` scene earns its keep, because the interaction (each rail lights up on focus) needs to be live.

I'd pick **Option 1 or 2 as the hero**, and let Option 3 be a quieter secondary moment.

### Smaller animated touches that add up

- **Window light progression.** As scroll passes the "Phase 1" precinct, individual house windows light up one at a time, cluster by cluster. Pure CSS — but feels alive.
- **Material samples that rotate slowly.** On hover over a villa card, a small swatch (terrazzo, oak, brass) rotates on a 3D plane. Use as a hover state only.
- **Map line drawing.** SVG `stroke-dasharray` animation on scroll-progress — pen-drawing a road from Lekki to the estate. This single moment communicates "40 minutes from Lekki" better than any number.
- **Doppler ambience.** A barely-audible loop of birds + distant generator hum that fades in at the infrastructure scene. (Optional, with a mute toggle.)
- **Gates that close on exit.** When the user reaches the bottom CTA, the same gates from the hero close behind them. It frames the page as a private viewing.
- **Counters that bias toward "weight."** $549M and 1,500 residences should *fall into place* like a Rolex tickover, not Vegas slot-spin. Slow easing, settled position before user notices.

### What I'd specifically *not* do

- A floating 3D logo on the hero. Tired.
- Auto-rotating 3D villa models on every card. Looks like a real estate portal.
- Cursor trails / sparkles / particle systems. Wedding-photographer energy.
- Smooth-scroll libraries that hijack the scrollbar entirely. Lenis is fine, locomotive in 2026 is overkill.
- WebGL shaders on the body background. Always reads as student work.

## The stack I'd reach for

- **GSAP + ScrollTrigger** — animation engine. The single most important dependency.
- **Image sequences for hero scenes** — render in Blender/C4D, encode as WebP sequence or MP4, scrub with `<canvas>` or `scroll-driven-animations`. This is the secret of *every* cinematic site you've ever liked.
- **react-three-fiber, sparingly** — only for the Spine scene and material swatches. Don't try to model the whole estate live.
- **A single sound moment**, with a clearly visible mute affordance — restraint.
- **`prefers-reduced-motion`** respected throughout. A luxury brand that ignores accessibility reads as careless.

If you want, I can wire up one of these as a working prototype — my recommendation would be **Direction B (Day to FGIP) with the scroll-scrubbed day-to-night image sequence as the hero 3D moment, the window-lighting progression at the infrastructure scene, and gates that close on the final CTA**. That gives you the cinematic feel with three distinct motion ideas and no risk of over-engineering. Want me to build it?

## User

okay what's your recommendation for choice?

## Assistant

**Direction C — "Sky to Stone."**

I floated B last turn because it's the cheapest to make cinematic, but if I'm picking for FGIP specifically, C is the stronger choice. Here's why:

1. **Scale is your actual story.** 1,500 units, 5 precincts, $549M, the Lagos corridor — these are *spatial* facts, not emotional ones. A camera that physically descends from 6,000m down to a kettle on a kitchen counter dramatises that scale in a way no copy or amenity grid can. B is poetic; C is *evidentiary*.
2. **It services both audiences without forking the page.** An investor reads the orbital → masterplan → infrastructure pullback as a pitch. A prospective resident reads the villa → room → detail sequence as a home. Same scroll, two readings.
3. **The infrastructure pullback is the killer moment.** "We're inside a beautiful living room → camera pulls back through the wall → the entire infrastructure spine is revealed running behind every home." That single beat tells investors *and* residents that what's behind the wall is what makes the front of the wall possible. A and B can both gesture at infrastructure; only C makes it the dramatic reveal.
4. **It's the most differentiated.** Gates-opening (A) and time-of-day (B) are both well-trodden tropes — beautifully done in many luxury sites already. The descending-camera narrative is rarer and reads as confident, which matches a $549M project's posture better than nostalgic.
5. **It ages well.** As Phase 1 → 2 → 3 completes, the masterplan view evolves — you can re-render the aerial sequence every year and the rest of the site stays true.

**The hero 3D moment for C:** a single scroll-scrubbed image sequence — Blender camera path from 6,000m down to the kitchen — running across scenes 1-5. Same camera move, just rendered once. That's it. Everything else is GSAP + parallax + the live infrastructure pullback.

If you want, I'll fork C into a working scrolling prototype (real GSAP, real scrub, placeholder image sequence) so you can feel the motion before committing.

## User

can we mix features from all three?

## Assistant

Yes — and honestly, that's probably the right move. The three were sketched as pure directions to make the differences legible; in production, the best version steals the strongest beat from each. Here's a director's cut I'd propose:

## The merged storyboard — "From the Sky, Through the Day, Behind the Wall"

**Act I · The arrival** *(from A — emotional entry)*
1. **Gates closed at golden hour** — wordmark drifts on cursor. *This sets your day-to-night clock starting at dusk.*
2. **Threshold** — gates open, boulevard revealed.

**Act II · The scale** *(from C — strategic)*
3. **Lift off** — camera doesn't drive forward, it *rises*. Boulevard recedes; we ascend to 6,000m over Ogun State. (This is the surprise — viewer expects a drive, gets a rocket.)
4. **The masterplan from above** — 1,500 units, Phase 1 in orange. Camera descends through the plan toward one villa.
5. **Touchdown at a single home** — sky shifts to **dawn**. *Day-to-night cycle now running.*

**Act III · A life inside** *(from B — emotional warmth)*
6. **Through the window** — mask reveal into the living room. Morning light.
7. **A day at FGIP** — montage: pool deck at noon, school at lunchtime, retail at 4pm, lagoon walk at golden hour. Light pushes through the page.

**Act IV · The reveal** *(from C — killer moment)*
8. **The pullback** — interior at golden hour, camera pulls back *through the wall*, exposing the **infrastructure spine** running behind every home. Light becomes dusk.
9. **The estate switches on** *(from B's "night the estate lights up")* — windows ignite cluster by cluster across the precinct. Counters: 32 MW, 6,000 m³/d, 99.9%, 24/7. Sky is now full night.

**Act V · The decision** *(from C — dual audience)*
10. **Voices** — residents appear under a starlit estate; audio on hover.
11. **Where we are today** — Phase 1 allocation bar + the $184M investor card.

**Coda** *(from A — bookend)*
12. **Gates close** — back to dawn. The journey loops, inviting a second read.

## Why this works

- **Three motion devices, one budget:** scroll-scrubbed day-to-night sky (B) running across acts I → V, a single 3D camera descent (C) used twice — orbital and wall-pullback — and gates as bookends (A). No fourth technique.
- **It honours your two audiences without forking:** investors get acts II and IV (scale + infrastructure); residents get acts III and V (the day, the voices, the home). Same scroll, two readings.
- **The clock is the spine.** Starting at dusk and looping back to dawn turns the whole page into one continuous day. That single decision is what makes it feel cinematic instead of cobbled-together.

## Want me to wire it up?

I can do either or both:

1. **Add it as a 4th artboard** on the wireframe canvas — "D · Director's Cut" — so you can compare it side-by-side with the three pure directions.
2. **Fork it into a working scrolling prototype** with GSAP + ScrollTrigger, a placeholder scroll-scrubbed image sequence, the wall-pullback, and the closing-gates ending. That gives you something to feel before committing the render budget.

My recommendation: do (1) first as a sketch to lock the narrative, then (2) once you're happy with the order. Want me to start with the 4th artboard?

## User

add it as 4th. Make it the best of the three worlds

## Assistant

_[tool: write_file]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Added — **D · Director's Cut ★** is now the fourth artboard on the canvas. Twelve scenes structured in five acts plus a coda:

- **Act I · The arrival** — gates closed at golden hour (sets the day-clock), threshold opens.
- **Act II · The scale** — *the surprise:* camera lifts to 6,000m instead of driving forward, then descends through the masterplan and lands at a single villa as the sky resets to dawn.
- **Act III · A life inside** — through the window into a living room, then a four-tile day montage (school → pool → retail → lagoon) with the sky scrubbing 09:00 → 17:30.
- **Act IV · The reveal** — the killer moment: camera pulls back through the wall and exposes the five infrastructure rails (32 MW · 6,000 m³/d · 48 km · 99.9% · 24/7). Sky becomes dusk. Next scene, windows light up cluster by cluster as numbers settle.
- **Act V · The decision** — resident voices, then the Phase 1 allocation bar + the $184M investor card.
- **Coda** — gates close, day-clock loops back to dawn, "The estate keeps a key for you."

The same three motion budgets carry the whole page: **one scroll-scrubbed day-to-night sky**, **one 3D camera path used twice** (orbital descent + wall pullback), and **gates as bookends**. Nothing else needs to be cinematic — those three carry it.

Audience Tweak still adapts scene 11 (Resident / Both / Investor); annotation toggle still hides the orange call-outs for a clean read.

Want me to fork this into a real scrolling GSAP prototype next? I'd ship it with placeholder image sequences so you can feel the cadence before commissioning the renders.

## User

check out this webpages for some inspirations:

https://opalcamera.com/opal-tadpole

https://www.mersi-architecture.com/

https://www.sequel.co/

## Assistant

Let me have a look at all three.

_[tool: web_fetch]_

_[tool: web_fetch]_

_[tool: web_fetch]_

I read all three. Here's the cross-pollination that would actually serve FGIP — not just borrowed gestures, but moves that fit the story we already have:

## From Opal Tadpole — *embedded inline video*

The signature move on that page is treating the headline as a sentence with **tiny video clips embedded inside the words themselves** — "Introducing the Tadpole [video clip rotating] the smallest webcam ever built." It's playful and precise at the same time.

**For FGIP:** the manifesto line "We didn't wait for the grid. We built our own." would land 10× harder with a tiny inline video chip of the substation firing up, sitting right inside the sentence. Same trick for "Roads [video of paving] · Drainage [video of stormwater test] · Power [video of switchyard]" — the infrastructure facts become *receipts* instead of claims.

The other Opal idea worth stealing: their **exploded technical spec section** at the bottom — diagrams of the lens, sensor, microphone with metadata callouts. We have a perfect analogue: an "estate spec sheet" — exploded views of the power plant, the water treatment, the road cross-section. This lives best as a scene between *the pullback* and *the estate switches on* — it cools the temperature, gives investors something to chew on, and then we light the windows up.

## From Mersi Architecture — *restraint and the imagery-led grid*

Two things stand out: a two-line tagline ("Quiet luxury interiors / shaped by true stories") with almost no other hero copy, and a single-word navigation. The whole site trusts the imagery to do 90% of the work.

**For FGIP:** our hero is currently too busy. I'd cut it to two lines:

> **FGIP Legacy.**
> *A fully integrated estate, built around real life.*

That's it. No supporting subhead. No "1,500 residences · one integrated ecosystem" tagline. Strip the nav to single words too: *Estate · Homes · Story · Phase 1 · Tour*. The brand reads more confident the less it explains.

The other Mersi move: the **project tile pattern** — each tile labelled only with location · year · category. We should mirror that for villa cards: *Block A · 2026 · Villa* — no marketing copy, just metadata. Mersi-style.

## From Sequel — *manifesto + film + scorecard*

Three patterns here, all useful:

1. **"Watch the film" as a co-equal CTA in the hero** alongside the scroll cue. Their tagline is "Your legacy, made" and the hero offers a single film as the primary path through the brand. For FGIP — and given the name *FGIP Legacy* — this is almost too on-the-nose to ignore. The hero gets *Scroll to enter* on one side and *Watch the film* on the other.

2. **A manifesto block** — short, one-line beliefs stacked with whitespace. Sequel's reads as a series of standalone declarations ("Backing founders who bend reality. People who think impossible is an opinion…"). We should slot one between Act II and Act III. Mine for FGIP:

   > *We did not wait for the grid.*
   > *We built our own.*
   > *Infrastructure before architecture.*
   > *Allocation before advertisement.*
   > *Decades, not seasons.*

3. **The logo wall** — Sequel's is leagues and award bodies. Ours is partners: the architect, the EPC contractor, the M&E engineers, the local government partner, the financier. A quiet "who built this" row before the investor card. Signals seriousness without saying it.

## So — what I'd add to the Director's Cut

Four concrete scenes/edits, in order:

| # | Change | Inspired by |
|---|---|---|
| 1 | **Strip the hero** to two lines + add "Watch the film" CTA | Mersi + Sequel |
| 2 | Add a **Manifesto** scene between Act II and Act III (5 beliefs, slow-stagger reveal) | Sequel |
| 3 | Add an **Estate Spec Sheet** scene between the pullback and the lights-on — exploded technical views of the infrastructure with inline video chips on the key facts | Opal |
| 4 | Add a **Partners** row before the Allocation card | Sequel |

That takes the cut from 12 scenes to 15 — still tight, but now with two beats that specifically serve the *investor* audience (spec sheet + partners) and two that specifically serve *brand confidence* (stripped hero + manifesto).

Want me to apply these to the Director's Cut artboard?

## User

yeah make those changes

## Assistant

_[tool: read_file]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Done. The Director's Cut is now 15 scenes — three new beats added, hero stripped to confident two-line minimum:

**01 · Hero** — *FGIP Legacy. A fully integrated estate, built around real life.* + a "▶ Watch the film" pill alongside the scroll cue. Eyebrow gone, supporting line gone. Counter now 01 / 15.

**06 · A short manifesto** *(new, Sequel-inspired)* — five numbered one-liners, slow stagger, white-space-led:
> *01 We did not wait for the grid. / 02 We built our own. / 03 Infrastructure before architecture. / 04 Allocation before advertisement. / 05 Decades, not seasons.*

**10 · Estate spec sheet** *(new, Opal-inspired)* — exploded technical diagram (substation, water plant, road cross-section, drainage, CCTV) paired with **inline video chips embedded inside sentences**: "We didn't wait [▶ substation ignites] for the grid. Treated and tested [▶ pH probe] every day. Paved [▶ paver finishes] before a single home was sold." Receipts, not claims.

**13 · Who built this** *(new, Sequel-inspired)* — quiet 6-tile partner row (Architect · EPC · M&E · Security · Finance · Govt.), tile expands on hover. Sits right before the Allocation card so the investor reads "this is real" before they see the number.

All other scenes renumbered automatically (Through-the-Window is now 07, the Pullback is 09, Switches-On is 11, Voices is 12, Allocation is 14, Gates Close is 15). Audience Tweak still adapts scene 14; annotation toggle still hides the orange call-outs.

Want me to fork this into a real scrolling GSAP prototype next?

## User

Verifier agent check completed

## Assistant

Verifier confirms — 15 scenes, all sequential, no layout breaks. The Director's Cut is ready when you are.

Whenever you want, the next step is to fork it into a real scrolling GSAP prototype — placeholder image sequences for the day-clock and the camera moves, working pullback, working gates. Just say the word.

## User

remove wordings that makes it look like the estate has been built. Usef future tenses. We don't have families there yet. 

also check here for additional inspirtion:https://www.tomcardermedia.com/

Also add a proper last page like this:

## Assistant

_[tool: grep]_

Let me look at Tom Carder Media for additional cues, then I'll do the tense audit + footer scene in one pass.

_[tool: web_fetch]_

Let me audit copy across all four direction files for tense issues, then apply edits + add the footer scene.

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: read_file]_

_[tool: read_file]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: done]_

_[tool: fork_verifier_agent]_

Done. Two changes applied across the board:

**Tense corrected throughout.** Every line that implied the estate is already lived in has been moved to future / present-progressive:
- *"We didn't wait for the grid. We built our own."* → ***"We're not waiting for the grid. We're building our own."*** (manifesto + Direction A vision pull-quote + spec-sheet receipt)
- *"Come and see what we've built."* → ***"Come and see what we're building."***
- *"Every system that fails in Lagos is built in here."* → ***"Every system that fails in Lagos, engineered into this one."***
- *"It is the first house we have lived in where you can hear the morning."* → ***"A house where you'll be able to hear the morning."***
- *"Living here is the first place in Lagos I've felt the day actually end."* → ***"FGIP will be the first place in Lagos where the day actually ends."***
- *"Out on the water before traffic on the Lekki–Epe…"* → ***"Mornings on the lagoon, before the Lekki–Epe even wakes up."*** (attribution now reads "— A morning at FGIP, in 2027.")
- *"The first families"* / portrait labels like *"Block A · 2026"* → ***"First in line" / "The first reservations" / "Reserving Block A"***
- *"Tap to hear about a morning here"* → ***"Tap to hear what mornings here will feel like"***
- *"Paved before a single home was sold"* → ***"Paved before a single home is sold"***

**Scene 16 · The footer (new)** — TCM-inspired, four columns:
- **Brand statement + Speak-to-us** with the red-orange arrow button (matching the screenshot)
- **Navigation** — Estate · Homes · Story · Phase 1 · Tour (single-word, Mersi-style)
- **Contact** — hello@fgiplegacy.com, Sales Pavilion address, "by appointment"
- **Connect** — IG / in / X tiles + a hand-drawn **FGIP** corner-bracket stamp (the printer's-registration-mark style)
- Quiet legal row (© 2026 · Privacy · Terms · Cookies · Investor Relations)
- The giant **FGIP LEGACY.** wordmark anchors the page at the bottom, italic Cormorant Garamond, sized fluidly to the artboard

Director's Cut is now **16 scenes**. If you want the same footer mirrored into A / B / C as well, just say the word — it's a copy-paste.

## User

Verifier agent check completed

## Assistant

All clear — footer renders correctly, all four columns + giant wordmark + corner-bracket stamp, and the tense audit holds across every direction. Ready whenever you want to move to the next step (real GSAP prototype, mirror footer to A/B/C, or anything else).

