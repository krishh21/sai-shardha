import { useState } from 'react'
import birthdayImage from './assets/birthday-party-catering-service.webp'
import bulkImage from './assets/bulk.webp'
import chefImage from './assets/indian-chef-attire-serving-steaming-260nw-2629471937.webp'
import engagementImage from './assets/engagement-party-catering-service-500x500.webp'
import festivalImage from './assets/images.webp'
import houseImage from './assets/house.webp'
import maharashtrianMenuImage from './assets/maharastian.webp'
import nameImage from './assets/name.webp'
import officeMealImage from './assets/officemeal.webp'
import starterMenuImage from './assets/starter.webp'
import vastuImage from './assets/vastu.webp'
import weddingImage from './assets/wedding.webp'
import './App.css'

const phoneDisplay = '072187 76937'
const phoneDial = '+917218776937'
const email = 'saishraddhacaterers@example.com'
const whatsappMessage = encodeURIComponent(
  'Hi Sai Shraddha Caterers, I would like to enquire about catering services.',
)

const services = [
  {
    title: 'Wedding Catering',
    text: 'Traditional Indian wedding menus with buffet service, sweets, starters, and full meal planning.',
    image: weddingImage,
  },
  {
    title: 'Birthday Parties',
    text: 'Fun party menus for kids and families with snacks, mains, desserts, and live counter options.',
    image: birthdayImage,
  },
  {
    title: 'Engagement Catering',
    text: 'Elegant food setups for ring ceremonies, family gatherings, and pre-wedding celebrations.',
    image: engagementImage,
  },
  {
    title: 'Corporate Catering',
    text: 'Office lunches, team events, packed meals, breakfast, tea snacks, and professional buffet service.',
    image: festivalImage,
  },
  {
    title: 'Festival Catering',
    text: 'Special festive menus for Ganeshotsav, Diwali, Navratri, community events, and family pujas.',
    image: chefImage,
  },
  {
    title: 'House Party Catering',
    text: 'Compact, tasty menus for home parties, get-togethers, weekend dinners, and family functions.',
    image: houseImage,
  },
  {
    title: 'Vastushanti Catering',
    text: 'Satvik and traditional meal options for Vastushanti, griha pravesh, and religious ceremonies.',
    image: vastuImage,
  },
  {
    title: 'Naming Ceremony Catering',
    text: 'Fresh and homely menus for naming ceremonies, baby showers, and close family celebrations.',
    image: nameImage,
  },
  {
    title: 'Bulk Food Orders',
    text: 'Large quantity food orders for societies, offices, events, hostels, and group celebrations.',
    image: bulkImage,
  },
]

const menuPackages = [
  {
    title: 'Traditional Maharashtrian',
    items: 'Puri, bhaji, dal, rice, sweets, farsan, chutneys',
    image: maharashtrianMenuImage,
  },
  {
    title: 'Premium Wedding Buffet',
    items: 'Starters, live counter, main course, desserts, drinks',
    image: starterMenuImage,
  },
  {
    title: 'Office & Corporate Meals',
    items: 'Packed lunch, buffet setup, tea snacks, breakfast',
    image: officeMealImage,
  },
]

const whyChooseUs = [
  'Fresh ingredients prepared close to serving time',
  'Flexible menus for small and large guest counts',
  'Neat buffet setup with punctual service',
  'Local team available across Wakad and Pune',
]

const processSteps = [
  'Share date, location, and guest count',
  'Choose menu and service style',
  'Confirm booking and final quantity',
  'Enjoy hot food and smooth service',
]

const testimonials = [
  {
    quote:
      'Food quality was excellent and service was on time. Guests appreciated the taste and presentation.',
    name: 'Rahul Patil',
    event: 'Family function',
  },
  {
    quote:
      'They handled our office lunch very smoothly. Good quantity, polite staff, and clean packaging.',
    name: 'Sneha Kulkarni',
    event: 'Corporate lunch',
  },
  {
    quote:
      'Perfect choice for our ceremony. The menu suggestions helped us plan without stress.',
    name: 'Amit Jadhav',
    event: 'Wedding event',
  },
]

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=900&q=80',
    alt: 'Buffet catering table with fresh dishes',
  },
  {
    src: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80',
    alt: 'Chef preparing food in a professional kitchen',
  },
  {
    src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80',
    alt: 'Decorated event dining setup',
  },
]

const contactOptions = [
  {
    title: 'WhatsApp Chat',
    text: 'Chat with our catering team',
    href: `https://wa.me/${phoneDial.replace('+', '')}?text=${whatsappMessage}`,
    className: 'whatsapp',
    icon: '☏',
    external: true,
  },
  {
    title: 'Call Now',
    text: 'Speak with us directly',
    href: `tel:${phoneDial}`,
    className: 'call',
    icon: '☎',
  },
  {
    title: 'Email Us',
    text: 'Send your requirements',
    href: `mailto:${email}?subject=${encodeURIComponent('Catering enquiry')}`,
    className: 'email',
    icon: '✉',
  },
]

function Header() {
  return (
    <nav className="topbar" aria-label="Primary navigation">
      <a className="brand" href="#home" aria-label="Sai Shraddha Caterers home">
        <span className="brand-mark">SS</span>
        <span>Sai Shraddha Caterers</span>
      </a>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#why">Why Us</a>
        <a href="#reviews">Reviews</a>
        <a className="nav-call" href={`tel:${phoneDial}`}>
          Call Now
        </a>
      </div>
    </nav>
  )
}

function Hero({ onContactClick, isContactOpen }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <p className="eyebrow">4.8 rated caterer in Wakad, Pune</p>
        <h1>Fresh, festive catering for every special occasion.</h1>
        <p className="hero-copy">
          Sai Shraddha Caterers serves flavorful vegetarian and event menus for
          weddings, family functions, corporate gatherings, and celebrations
          across Pimpri-Chinchwad and Pune.
        </p>

        <div className="hero-actions">
          <button
            className="primary-button"
            type="button"
            aria-expanded={isContactOpen}
            aria-controls="floating-contact-panel"
            onClick={onContactClick}
          >
            Contact Us
          </button>
          <a className="secondary-button" href="#services">
            View Services
          </a>
        </div>
      </div>

      <div className="hero-image" aria-label="Catering buffet presentation">
        <img
          src="https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?auto=format&fit=crop&w=1200&q=85"
          alt="Indian catering buffet with colorful dishes"
        />
        <div className="rating-card">
          <strong>4.8/5</strong>
          <span>162 Google reviews</span>
        </div>
      </div>
    </section>
  )
}

function BusinessInfo() {
  return (
    <section className="info-strip" aria-label="Business details">
      <div>
        <span>Address</span>
        <strong>Bhumkar Chowk, Wakad, Pune 411057</strong>
      </div>
      <div>
        <span>Hours</span>
        <strong>Open 24 hours</strong>
      </div>
      <div>
        <span>Phone</span>
        <strong>{phoneDisplay}</strong>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src="https://lh3.googleusercontent.com/gps-cs-s/AHRPTWnW8tOGgYS3HtTuhrSB_JPiSTCjThOaGcZMsDo2x_YICQu-PlkLxboGe5v-VTmzB9WPPbnO0YqhPWL_nfvu5yXfMS1wQa16M0HkoA9Bxu0aHzYwcp4pPUiUbOAZnHfs_Q2EjP1raKHyI64=s680-w680-h510"
          alt="Catering team preparing food for an event"
        />
      </div>
      <div className="about-content">
        <p className="eyebrow">About Sai Shraddha</p>
        <h2>Local catering with homely taste and event-ready service.</h2>
        <p>
          Based near Bhumkar Chowk, Sai Shraddha Caterers helps families and
          businesses plan food for important occasions without confusion. The
          focus is simple: fresh preparation, generous quantity, balanced taste,
          and respectful service for every guest.
        </p>
        <div className="about-stats">
          <div>
            <strong>162+</strong>
            <span>Google reviews</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Booking support</span>
          </div>
          <div>
            <strong>4.8</strong>
            <span>Customer rating</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="services-section" id="services">
      <div className="section-heading">
        <p className="eyebrow">What we serve</p>
        <h2>Complete catering support from menu planning to service.</h2>
      </div>

      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <img src={service.image} alt={`${service.title} Indian catering`} />
            <div>
              <span aria-hidden="true">✓</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function MenuPackages() {
  return (
    <section className="menu-section" id="menus">
      <div className="section-heading">
        <p className="eyebrow">Popular menus</p>
        <h2>Packages for intimate poojas, office meals, and grand weddings.</h2>
      </div>
      <div className="menu-grid">
        {menuPackages.map((menu) => (
          <article className="menu-card" key={menu.title}>
            <img src={menu.image} alt="" />
            <div>
              <h3>{menu.title}</h3>
              <p>{menu.items}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function WhyChooseUs() {
  return (
    <section className="why-section" id="why">
      <div>
        <p className="eyebrow">Why families book us</p>
        <h2>Dependable catering that keeps the host relaxed.</h2>
        <p>
          From the first call to final serving, the team focuses on taste,
          quantity, hygiene, and a smooth guest experience.
        </p>
      </div>
      <ul className="why-list">
        {whyChooseUs.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

function Process() {
  return (
    <section className="process-section">
      <div className="section-heading">
        <p className="eyebrow">Simple booking</p>
        <h2>Plan your catering in four clear steps.</h2>
      </div>
      <div className="process-grid">
        {processSteps.map((step, index) => (
          <article className="process-card" key={step}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{step}</h3>
          </article>
        ))}
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="gallery-section" aria-label="Catering gallery">
      {gallery.map((image) => (
        <img key={image.src} src={image.src} alt={image.alt} />
      ))}
    </section>
  )
}

function Testimonials() {
  return (
    <section className="testimonials-section" id="reviews">
      <div className="section-heading">
        <p className="eyebrow">Customer words</p>
        <h2>Trusted for taste, timing, and service.</h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <article className="testimonial-card" key={testimonial.name}>
            <p>“{testimonial.quote}”</p>
            <strong>{testimonial.name}</strong>
            <span>{testimonial.event}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

function AreaAndFaq() {
  return (
    <section className="area-faq-section">
      <div className="area-card">
        <p className="eyebrow">Serving area</p>
        <h2>Available across Wakad, Hinjewadi, Baner, Pimpri-Chinchwad, and Pune.</h2>
        <p>
          Share your venue location and guest count to get menu suggestions and
          service options for your event.
        </p>
      </div>
      <div className="faq-list">
        <h3>Quick questions</h3>
        <details>
          <summary>Can I customize the menu?</summary>
          <p>Yes, menus can be adjusted by event type, budget, and guest count.</p>
        </details>
        <details>
          <summary>Do you handle small events?</summary>
          <p>Yes, birthday parties, poojas, and family meals can be planned too.</p>
        </details>
        <details>
          <summary>How fast should I book?</summary>
          <p>For weekends and wedding dates, early confirmation is recommended.</p>
        </details>
      </div>
    </section>
  )
}

function CTA() {
  return (
    <section className="cta-section" id="contact">
      <p className="eyebrow">Ready to go with Sai Shraddha?</p>
      <h2>Planning an event in Pune?</h2>
      <p>Talk to Sai Shraddha Caterers and get a menu suggestion today.</p>
      <div className="cta-actions">
        <a className="primary-button" href={`tel:${phoneDial}`}>
          Call {phoneDisplay}
        </a>
        <a
          className="secondary-button"
          href={`https://wa.me/${phoneDial.replace('+', '')}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp Chat
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer-section">
      <div>
        <strong>Sai Shraddha Caterers</strong>
        <p>Fresh catering for weddings, family functions, office meals, and celebrations.</p>
      </div>
      <div>
        <span>Address</span>
        <p>Bhumkar Chowk, Bhumkar Nagar, Wakad, Pune 411057</p>
      </div>
      <div>
        <span>Contact</span>
        <a href={`tel:${phoneDial}`}>{phoneDisplay}</a>
        <a href={`mailto:${email}`}>{email}</a>
      </div>
    </footer>
  )
}

function FloatingContact({ isOpen, onClose, onToggle }) {
  return (
    <>
      {isOpen && (
        <button
          className="contact-backdrop"
          type="button"
          aria-label="Close contact options"
          onClick={onClose}
        />
      )}

      <div className="floating-contact" id="floating-contact-panel">
        {isOpen && (
          <div className="floating-options" aria-label="Contact options">
            {contactOptions.map((option) => (
              <a
                className="floating-option"
                href={option.href}
                key={option.title}
                target={option.external ? '_blank' : undefined}
                rel={option.external ? 'noreferrer' : undefined}
              >
                <span>
                  <strong>{option.title}</strong>
                  <small>{option.text}</small>
                </span>
                <i className={option.className} aria-hidden="true">
                  {option.icon}
                </i>
              </a>
            ))}
          </div>
        )}

        <button
          className={`floating-toggle ${isOpen ? 'open' : ''}`}
          type="button"
          aria-label={isOpen ? 'Close contact options' : 'Open contact options'}
          aria-expanded={isOpen}
          onClick={onToggle}
        >
          {isOpen ? '×' : '☏'}
        </button>
      </div>
    </>
  )
}

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <main className={`site-shell ${isContactOpen ? 'contact-is-open' : ''}`}>
      <Header />
      <Hero
        isContactOpen={isContactOpen}
        onContactClick={() => setIsContactOpen(true)}
      />
      <BusinessInfo />
      <About />
      <Services />
      <MenuPackages />
      <WhyChooseUs />
      <Process />
      <Gallery />
      <Testimonials />
      <AreaAndFaq />
      <CTA />
      <Footer />
      <FloatingContact
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        onToggle={() => setIsContactOpen((open) => !open)}
      />
    </main>
  )
}

export default App
