import { services } from "../data/properties";

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="tag">Our Services</span>
          <h2>Complete Real Estate Solutions</h2>
          <p>From site selection to possession — we handle everything for you.</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div className="service-item" key={i}>
              <span className="icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
