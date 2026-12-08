
import Planner from './Planner'
import './App.css'

function App() {
  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <div className="app">
      <nav className="navbar">
        <a className="brand" href="#home">
          ✈️ TripGenie<span>AI</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#explore">Explore</a>
          <a href="#planner">AI Planner</a>
          <a href="#features">Features</a>
        </div>

        <button className="nav-cta" onClick={() => goTo('planner')}>
          Plan a Trip →
        </button>
      </nav>

      <main>
        <section className="hero-new" id="home">
          <div className="hero-content">
            <div className="hero-pill">
              ✨ YOUR SMART TRAVEL COMPANION
            </div>

            <h1>
              Your next
              <span> adventure</span>
              <br />
              starts here.
            </h1>

            <p className="hero-description">
              Discover amazing destinations, create personalised
              itineraries and plan your dream holiday without
              losing track of your budget.
            </p>

            <div className="hero-actions">
              <button
                className="primary-cta"
                onClick={() => goTo('planner')}
              >
                Start Planning <span>→</span>
              </button>

              <button
                className="outline-cta"
                onClick={() => goTo('explore')}
              >
                Explore Destinations
              </button>
            </div>

            <div className="hero-trust">
              <div className="trust-item">
                <strong>🌍</strong>
                <span>Explore places</span>
              </div>
              <div className="trust-item">
                <strong>🧭</strong>
                <span>Smart itineraries</span>
              </div>
              <div className="trust-item">
                <strong>💰</strong>
                <span>Budget friendly</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="travel-image-card">
              <div className="travel-image">
                <span className="image-label">✦ EXPLORE THE WORLD</span>
                <span className="image-emoji">🏝️</span>
              </div>

              <div className="trip-card-content">
                <div>
                  <span className="small-label">YOUR NEXT ESCAPE</span>
                  <h3>Discover somewhere beautiful</h3>
                </div>
                <span className="trip-card-icon">✈️</span>
              </div>

              <div className="trip-card-footer">
                <span>📍 New experiences</span>
                <span>♡ Make memories</span>
              </div>
            </div>

            <div className="floating-note note-one">
              <span>🗺️</span>
              <div>
                <strong>Smart routes</strong>
                <small>Plan your journey</small>
              </div>
            </div>

            <div className="floating-note note-two">
              <span>💰</span>
              <div>
                <strong>Budget planner</strong>
                <small>Travel smarter</small>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-strip">
          <div>
            <strong>01</strong>
            <span>Choose your destination</span>
          </div>
          <div>
            <strong>02</strong>
            <span>Set your travel budget</span>
          </div>
          <div>
            <strong>03</strong>
            <span>Get your itinerary</span>
          </div>
        </section>

        <section className="destination-section" id="explore">
          <div className="section-heading">
            <span className="section-eyebrow">FIND YOUR NEXT ESCAPE</span>
            <h2>Where will you go next?</h2>
            <p>Get inspired by some amazing destinations.</p>
          </div>

          <div className="destination-grid">
            <button
              className="destination-card destination-goa"
              onClick={() => {
                goTo('planner')
              }}
            >
              <span>🏖️</span>
              <div>
                <h3>Goa</h3>
                <p>Beaches & sunshine</p>
              </div>
              <b>Plan trip →</b>
            </button>

            <button
              className="destination-card destination-paris"
              onClick={() => goTo('planner')}
            >
              <span>🗼</span>
              <div>
                <h3>Paris</h3>
                <p>Romance & culture</p>
              </div>
              <b>Plan trip →</b>
            </button>

            <button
              className="destination-card destination-bali"
              onClick={() => goTo('planner')}
            >
              <span>🌴</span>
              <div>
                <h3>Bali</h3>
                <p>Nature & relaxation</p>
              </div>
              <b>Plan trip →</b>
            </button>

            <button
              className="destination-card destination-dubai"
              onClick={() => goTo('planner')}
            >
              <span>🌆</span>
              <div>
                <h3>Dubai</h3>
                <p>Luxury & adventure</p>
              </div>
              <b>Plan trip →</b>
            </button>
          </div>
        </section>

        <section className="features-new" id="features">
          <div className="section-heading">
            <span className="section-eyebrow">TRAVEL MADE SIMPLE</span>
            <h2>Everything you need, in one place.</h2>
            <p>Your journey becomes easier with TripGenie AI.</p>
          </div>

          <div className="features-new-grid">
            <article>
              <span>🤖</span>
              <h3>Smart Trip Planner</h3>
              <p>Create day-wise travel itineraries based on your destination and trip duration.</p>
            </article>

            <article>
              <span>💰</span>
              <h3>Budget Estimator</h3>
              <p>Estimate your trip expenses and check whether your budget is sufficient.</p>
            </article>

            <article>
              <span>📍</span>
              <h3>Explore with Maps</h3>
              <p>Open recommended places and discover routes using Google Maps.</p>
            </article>

            <article>
              <span>🧳</span>
              <h3>Travel Planning</h3>
              <p>Organise your travel details and make planning more convenient.</p>
            </article>
          </div>
        </section>

        <section className="planner-section" id="planner">
          <Planner />
        </section>
      </main>

      <footer className="footer-new">
        <h2>✈️ TripGenie<span>AI</span></h2>
        <p>Your journey, intelligently planned.</p>
        <p className="footer-copy">© 2026 TripGenie AI · Explore more. Worry less.</p>
      </footer>
    </div>
  )
}

export default App
