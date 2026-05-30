export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <span className="tag">Get In Touch</span>
        <h2>Let&apos;s Find Your <span className="gold">Dream Home</span></h2>
        <p>Schedule a free consultation. We&apos;ll help you find the perfect property.</p>
        <div className="contact-grid">
          <div className="contact-details">
            <div><span>📍</span> 42, Shanti Niketan, New Delhi - 110021</div>
            <div><span>📞</span> +91 98765 43210</div>
            <div><span>✉️</span> hello@shreegriha.in</div>
          </div>
          <form className="contact-form" onSubmit={e => { e.preventDefault(); alert("Thank you! We'll be in touch shortly."); }}>
            <div className="form-row">
              <input type="text" placeholder="Full Name" required />
              <input type="email" placeholder="Email Address" required />
            </div>
            <div className="form-row">
              <input type="tel" placeholder="Phone Number" required />
              <select defaultValue="">
                <option value="" disabled>Preferred City</option>
                <option>Mumbai</option><option>Delhi</option><option>Bangalore</option><option>Pune</option><option>Jaipur</option>
              </select>
            </div>
            <textarea placeholder="Tell us about your dream home..." rows="3" />
            <button type="submit" className="btn-primary">Submit Enquiry →</button>
          </form>
        </div>
      </div>
    </section>
  );
}
