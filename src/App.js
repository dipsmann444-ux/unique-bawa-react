import React, { useState } from 'react';

export default function App() {
  const [form, setForm] = useState({ pickup: '', dropoff: '', datetime: '', passengers: 1, type: 'Standard' });
  const [message, setMessage] = useState(null);
  const [showDriver, setShowDriver] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(s => ({ ...s, [name]: value }));
  }

  function submitBooking(e) {
    e.preventDefault();
    if (!form.pickup || !form.dropoff || !form.datetime) {
      setMessage({ type: 'error', text: 'Please fill pickup, dropoff and date/time.' });
      return;
    }
    setMessage({ type: 'success', text: `Booking request received for ${form.type} from ${form.pickup} to ${form.dropoff} on ${new Date(form.datetime).toLocaleString()}.` });
    setForm(s => ({ ...s, pickup: '', dropoff: '', datetime: '' }));
  }

  return (
    <div className="app-root">
      <header className="header">
        <div className="brand">
          <div className="logo"><img src="/logo.svg" alt="Unique Bawa logo" /></div>
          <div>
            <h1>Unique Bawa</h1>
            <p className="tag">Your Ride, Your Way — Across India</p>
          </div>
        </div>
        <div className="actions">
          <button className="btn">Driver sign-up</button>
          <a className="btn primary" href="tel:+919216165828">Call +91 92161 65828</a>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-left">
            <h2>Pan-India rides, airport transfers, hourly rentals and corporate accounts.</h2>
            <p>Transparent fares, live driver tracking (coming soon), and friendly drivers.</p>
            <div className="cta">
              <a className="btn primary" href="#book">Book Now</a>
              <a className="btn" href="#contact">Contact</a>
            </div>
          </div>
          <div className="hero-right" id="book">
            <div className="card">
              <h3>Quick booking</h3>
              <form onSubmit={submitBooking}>
                <label>Pickup</label>
                <input name="pickup" value={form.pickup} onChange={handleChange} placeholder="Pickup address or landmark" />
                <label>Dropoff</label>
                <input name="dropoff" value={form.dropoff} onChange={handleChange} placeholder="Dropoff address or landmark" />
                <label>Date & time</label>
                <input name="datetime" value={form.datetime} onChange={handleChange} type="datetime-local" />
                <div className="row">
                  <div>
                    <label>Passengers</label>
                    <input name="passengers" value={form.passengers} onChange={handleChange} type="number" min="1" />
                  </div>
                  <div>
                    <label>Car type</label>
                    <select name="type" value={form.type} onChange={handleChange}>
                      <option>Standard</option>
                      <option>Premium</option>
                      <option>Minivan</option>
                      <option>Wheelchair-accessible</option>
                    </select>
                  </div>
                </div>
                <div className="row">
                  <button className="btn primary" type="submit">Request Ride</button>
                  <button className="btn" type="button" onClick={() => setMessage(null)}>Clear</button>
                </div>
              </form>
              {message && <div className={`notice ${message.type}`}>{message.text}</div>}
            </div>
            <p className="small">Prototype — backend integration coming soon.</p>
          </div>
        </section>

        <section id="services" className="services">
          <h3>Our services</h3>
          <div className="grid">
            <div className="feature"><h4>Local Rides</h4><p>Point-to-point trips within the city.</p></div>
            <div className="feature"><h4>Airport Transfers</h4><p>Flight tracking & meet-and-greet options.</p></div>
            <div className="feature"><h4>Hourly Hire</h4><p>Book by the hour for errands or events.</p></div>
            <div className="feature"><h4>Corporate</h4><p>Company accounts and invoicing.</p></div>
          </div>
        </section>

        <section id="drivers" className="drivers">
          <h3>Drivers — join us</h3>
          <p>Flexible shifts, daily payouts, and 24/7 support.</p>
          <div className="driver-panel">
            <div className="why">
              <h4>Why drivers choose Unique Bawa</h4>
              <ul>
                <li>Daily settlements</li>
                <li>Low commission model</li>
                <li>In-app navigation & support</li>
              </ul>
            </div>
            <div className="signup">
              <h4>Driver sign-up</h4>
              <p>Upload documents, vehicle details and start accepting rides.</p>
              <button className="btn">Sign up</button>
            </div>
          </div>
        </section>

        <section id="contact" className="contact">
          <h3>Contact & corporate</h3>
          <div className="card">
            <p>Email: dipsmann444@gmail.com</p>
            <p>Phone: +91 92161 65828</p>
            <p>Service Area: All India</p>
          </div>
        </section>
      </main>

      <footer className="footer">© {new Date().getFullYear()} Unique Bawa — Your Ride, Your Way — Across India.</footer>
    </div>
  );
}
