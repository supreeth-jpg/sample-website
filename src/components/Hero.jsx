export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="container hero-content">
        <span className="hero-badge">Trusted Since 1998</span>
        <h1>Your <span className="gold">Dream Home</span> in the Heart of India</h1>
        <p>Luxury residences across India&apos;s finest cities — find the perfect home your family deserves.</p>
        <form className="hero-search" onSubmit={e => e.preventDefault()}>
          <select defaultValue="">
            <option value="" disabled>City</option>
            <option>Mumbai</option><option>Delhi</option><option>Bangalore</option><option>Pune</option><option>Jaipur</option>
          </select>
          <select defaultValue="">
            <option value="" disabled>Type</option>
            <option>Apartment</option><option>Villa</option><option>Penthouse</option><option>Plot</option>
          </select>
          <select defaultValue="">
            <option value="" disabled>Budget</option>
            <option>₹50L - ₹1Cr</option><option>₹1Cr - ₹3Cr</option><option>₹3Cr - ₹5Cr</option><option>₹5Cr+</option>
          </select>
          <button type="submit">Search →</button>
        </form>
        <div className="hero-stats">
          <div><span className="stat-num">2,400+</span><span>Happy Families</span></div>
          <div><span className="stat-num">850+</span><span>Projects</span></div>
          <div><span className="stat-num">38</span><span>Cities</span></div>
        </div>
      </div>
    </section>
  );
}
