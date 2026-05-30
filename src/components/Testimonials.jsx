import { testimonials } from "../data/properties";

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="tag">Testimonials</span>
          <h2>What Our Families Say</h2>
        </div>
        {testimonials.map(t => (
          <div className="testimonial-item" key={t.id}>
            <blockquote>&ldquo;{t.text}&rdquo;</blockquote>
            <div className="testimonial-author">
              <div className="author-avatar">{t.initials}</div>
              <div>
                <strong>{t.name}</strong>
                <span>{t.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
