import { properties } from "../data/properties";

export default function Properties() {
  return (
    <section className="properties" id="properties">
      <div className="container">
        <div className="section-header">
          <span className="tag">Featured Listings</span>
          <h2>Premium Properties</h2>
          <p>Handpicked residences across India&apos;s finest locations.</p>
        </div>
        <div className="property-grid">
          {properties.map(p => (
            <a href="#contact" className="property-card" key={p.id}>
              <span className="prop-icon">{p.icon}</span>
              <div className="prop-info">
                <h3>{p.title}</h3>
                <p className="prop-location">{p.location}</p>
                <p className="prop-desc">{p.type} · {p.area} · {p.features}</p>
                <div className="prop-bottom">
                  <span className="prop-price">{p.price}</span>
                  <span className="prop-btn">Details →</span>
                </div>
              </div>
            </a>
          ))}
        </div>
        <div className="view-all">
          <a href="#contact">View all properties →</a>
        </div>
      </div>
    </section>
  );
}
