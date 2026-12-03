import SectorCards from "./SectorCards";

// Home-page introduction: who ARAX is and the sectors it supports.
export default function HomeSectors() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head section-head--split" data-reveal>
          <div>
            <p className="eyebrow">Sectors</p>
            <h2 className="h2">
              Australian-based service provider with extended delivery
              capability
            </h2>
          </div>
          <p className="lead">
            Supporting the Water & Wastewater, Power & Renewable Energy, and
            Mining sectors
          </p>
        </div>

        <SectorCards variant="photo" href="/what-we-do#sectors" />
      </div>
    </section>
  );
}
