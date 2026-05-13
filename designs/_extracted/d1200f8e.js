// Main app entry — runs after all variation scripts loaded
(function() {
  const { DesignCanvas, DCSection, DCArtboard } = window;
  const { VariationA } = window;

  function App() {
    return (
      <DesignCanvas>
        <DCSection id="homes" title="Reflex IA — Homepage" subtitle="Direction A v2 — illustration hero + catégories en badges colorés + featured + 3 sub-articles">
          <DCArtboard id="a-v2" label="A v2 · Continuité éditoriale" width={1280} height={2600}>
            <VariationA />
          </DCArtboard>
        </DCSection>
      </DesignCanvas>
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(<App />);
})();
