export function PageEffects() {
  return (
    <>
      <div id="preloader">
        <span className="pre-logo">
          <img src="/img/logo.png" alt="Access Solar Energy" width="121" height="88" />
        </span>
        <span id="preCount">000</span>
      </div>
      <div id="cDot" />
      <div id="cRing" />
      <div id="progress" />
    </>
  );
}

export function GridOverlay() {
  return (
    <div className="grid-overlay" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <div className="col" key={i}>
          <span className="num">{i + 1}</span>
        </div>
      ))}
    </div>
  );
}