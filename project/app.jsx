// App entry — three direction filmstrips, side-by-side on a design canvas.

const App = () => {
  const [t, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "showAnnotations": true,
    "audience": "both"
  }/*EDITMODE-END*/);

  // Toggle body class based on annotation visibility
  React.useEffect(() => {
    document.body.classList.toggle('no-anno', !t.showAnnotations);
  }, [t.showAnnotations]);

  // Filter scenes based on which audience track is showing — display via a
  // body attribute the direction files can react to if they want.
  React.useEffect(() => {
    document.body.setAttribute('data-audience', t.audience);
  }, [t.audience]);

  return (
    <React.Fragment>
      <DesignCanvas>
        <DCSection
          id="fgip-landing-wireframes"
          title="FGIP Legacy — Landing Page Wireframes"
          subtitle="Three scrollytelling directions · each artboard is a vertical filmstrip of scroll moments · annotations call out the GSAP technique driving each scene."
        >
          <DCArtboard id="d1" label="A · The Arrival" width={920} height={3520}>
            <D1 />
          </DCArtboard>
          <DCArtboard id="d2" label="B · A Day at FGIP" width={920} height={3060}>
            <D2 />
          </DCArtboard>
          <DCArtboard id="d3" label="C · Sky to Stone" width={920} height={3060}>
            <D3 />
          </DCArtboard>
          <DCArtboard id="d4" label="D · Director's Cut ★" width={960} height={6100}>
            <D4 />
          </DCArtboard>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel title="Tweaks">
        <TweakSection title="View">
          <TweakToggle
            label="Show GSAP annotations"
            value={t.showAnnotations}
            onChange={(v) => setTweak('showAnnotations', v)}
            help="Hide the orange call-outs to evaluate each wireframe on its own."
          />
        </TweakSection>
        <TweakSection title="Audience emphasis">
          <TweakRadio
            label="Lead audience"
            value={t.audience}
            options={[
              { value: 'resident', label: 'Resident' },
              { value: 'both', label: 'Both' },
              { value: 'investor', label: 'Investor' },
            ]}
            onChange={(v) => setTweak('audience', v)}
            help="FGIP has two audiences: prospective residents (book a tour) and Phase 1 investors ($184M). The final scene of each direction adapts."
          />
        </TweakSection>
      </TweaksPanel>
    </React.Fragment>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
