"use client";

import { useEffect, useState } from "react";

const events = [
  {
    title: "Dawat e Walima",
    date: "Saturday, 15 June 2027 · 10 Dhul Hijjah 1448 Hijri",
    time: "7:00 PM onwards",
    venue: "Grand Palace Banquet, Sample City",
    image: "/images/icon-walima.png",
    iconAlt: "Golden Walima celebration emblem",
  },
];

const stars = Array.from({ length: 44 }, (_, index) => ({
  left: `${(index * 37 + 8) % 100}%`,
  top: `${(index * 23 + 5) % 62}%`,
  animationDelay: `${-((index * 7) % 50) / 10}s`,
  width: `${index % 5 === 0 ? 3 : 2}px`,
  height: `${index % 5 === 0 ? 3 : 2}px`,
}));

const lanterns = ["8%", "28%", "49%", "72%", "91%"];

function useCountdown() {
  const [remaining, setRemaining] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const target = new Date("2027-06-15T19:00:00+05:30").getTime();
    const update = () => {
      const seconds = Math.max(0, Math.floor((target - Date.now()) / 1000));
      setRemaining([
        Math.floor(seconds / 86400),
        Math.floor((seconds % 86400) / 3600),
        Math.floor((seconds % 3600) / 60),
        seconds % 60,
      ]);
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return remaining;
}

export default function Invitation() {
  const [isOpen, setIsOpen] = useState(false);
  const countdown = useCountdown();

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".reveal");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function openInvitation() {
    setIsOpen(true);
    document.body.classList.remove("sealed");
    window.setTimeout(() => {
      document.getElementById("invitation-cover")?.setAttribute("hidden", "true");
      document.getElementById("couple-names")?.focus({ preventScroll: true });
    }, 1050);
  }

  return (
    <>
      <section
        className={`envelope-cover${isOpen ? " opening" : ""}`}
        id="invitation-cover"
        aria-label="Open wedding invitation"
      >
        <p className="cover-kicker">With the blessings of Allah · A wedding invitation</p>
        <h1 className="cover-title">
          <span>A &amp; Z</span>
          <em>ALI · ZARA</em>
        </h1>
        <p className="cover-names">15 <span>·</span> 06 <span>·</span> 27</p>
        <button
          className="envelope-button"
          type="button"
          onClick={openInvitation}
          aria-label="Open Ali and Zara's wedding invitation"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/envelope.png"
            alt="Royal sapphire blue envelope with golden Mughal embroidery"
          />
          <span className="envelope-seal" aria-hidden="true">A · Z</span>
        </button>
        <p className="open-hint">Tap the envelope to open</p>
        <span className="cover-corner cover-corner-top" aria-hidden="true">✧</span>
        <span className="cover-corner cover-corner-bottom" aria-hidden="true">✧</span>
      </section>

      <div className={`invitation-content${isOpen ? " invitation-open" : ""}`}>
        <header className="hero" id="nikah-scene">
          <div className="hero-sky" aria-hidden="true">
            {stars.map((star, index) => (
              <span className="hero-star" style={star} key={index} />
            ))}
            {lanterns.map((left, index) => (
              <span className="hero-lantern" style={{ left, animationDelay: `${-index * 3}s` }} key={left}>
                <i />
              </span>
            ))}
          </div>
          <div className="hero-copy">
            <p className="eyebrow hero-invite">In the Name of Allah, The Most Beneficent &amp; Merciful</p>
            <p className="hero-pairs">With family &amp; friends, you are warmly invited</p>
            <h2 id="couple-names" tabIndex={-1}>Ali <em>with</em> Zara</h2>
            <p className="hero-date">Saturday, 15 June 2027 <span>·</span> 7:00 PM onwards</p>
            <p className="hero-hijri">10 Dhul Hijjah 1448 Hijri</p>
          </div>
          <div className="hero-art">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero.png"
              alt="A moonlit royal Mughal nikah stage surrounded by flowers and lanterns"
              fetchPriority="high"
            />
          </div>
          <a className="hero-scroll" href="#invitation">A beautiful beginning <span aria-hidden="true">↓</span></a>
        </header>

        <main>
          <section className="section introduction" id="invitation">
            <div className="intro-copy reveal">
              <div className="monogram-seal" aria-hidden="true">A·Z</div>
              <p className="eyebrow">A family invitation</p>
              <h2>With the blessings of Allah</h2>
              <p className="blessing">
                “In the Name of Allah, The Most Beneficent &amp; Merciful”<br />
                Mr. &amp; Mrs. Ahmed Khan &amp; Fatima Khan solicit your esteemed presence with family &amp; friends on the auspicious occasion of the wedding ceremony of their beloved son.
              </p>
              <div className="families">
                <div>
                  <strong>Ali</strong>
                  <span>Son of<br />Mr. Ahmed Khan<br />Mrs. Fatima Khan</span>
                </div>
                <span className="family-amp" aria-hidden="true">&amp;</span>
                <div>
                  <strong>Zara</strong>
                  <span>Daughter of<br />Mr. Imran Malik<br />Mrs. Amina Malik</span>
                </div>
              </div>
              <div className="ornament" aria-hidden="true">✧ ───── ✧ ───── ✧</div>
              <p className="invitee-line"><span>Dear</span> ____________________</p>
            </div>
          </section>

          <section className="countdown-section" aria-label="Countdown to the Walima">
            <div className="sparkles" aria-hidden="true">
              {Array.from({ length: 24 }, (_, index) => <span key={index} />)}
            </div>
            <p className="eyebrow">Until the Dawat e Walima</p>
            <div className="countdown" role="timer" aria-live="off">
              {countdown.map((value, index) => (
                <div className="countdown-unit" key={index}>
                  <strong>{String(value).padStart(2, "0")}</strong>
                  <span>{["Days", "Hours", "Minutes", "Seconds"][index]}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="section celebrations" id="celebrations">
            <div className="section-heading reveal">
              <p className="eyebrow">An invitation to celebrate</p>
              <h2>Dawat e Walima</h2>
              <div className="ornament" aria-hidden="true">✧</div>
            </div>
            <div className="event-grid">
              {events.map((event) => (
                <article className="event-card reveal" key={event.title}>
                  <div className="event-icon">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={event.image} alt={event.iconAlt} loading="lazy" />
                  </div>
                  <p className="eyebrow">The celebration</p>
                  <h3>{event.title}</h3>
                  <p className="event-date">{event.date}<br />{event.time}</p>
                  <p className="event-venue">{event.venue}</p>
                </article>
              ))}
            </div>
            <p className="event-note">We look forward to welcoming you and your family for an evening of joy and togetherness.</p>
          </section>

          <section className="venue-section">
            <div className="venue-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/venue.png" alt="An ornate royal celebration venue" loading="lazy" />
            </div>
            <div className="venue-copy reveal">
              <p className="eyebrow">The Walima · 7:00 PM onwards</p>
              <h2>Join us<br /><em>in celebration.</em></h2>
              <p className="venue-city">Grand Palace Banquet</p>
              <p>123 Celebration Avenue,<br />Sample City,<br />PIN 000000,<br />India.</p>
              <a className="venue-button" href="https://maps.google.com/?q=Grand+Palace+Banquet" target="_blank" rel="noreferrer">Open venue map <span aria-hidden="true">↗</span></a>
            </div>
          </section>

          <section className="section quote-section">
            <div className="quote-copy reveal">
              <div className="moon-ornament" aria-hidden="true">☾</div>
              <blockquote>“In the Name of Allah, The Most Beneficent &amp; Merciful”</blockquote>
              <p className="quote-source">With best compliments from</p>
              <div className="ornament" aria-hidden="true">✧</div>
              <p className="compliments">Khan &amp; Malik Family</p>
            </div>
          </section>

          <section className="balcony-scene" aria-label="A royal wedding scene">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/balcony.png" alt="An ornate palace balcony prepared for a wedding celebration" loading="lazy" />
          </section>
        </main>

        <footer className="footer">
          <p className="eyebrow">With best compliments from</p>
          <h2>Khan <em>&amp;</em> Malik Family</h2>
          <p className="footer-date">A &amp; Z · 15 · 06 · 2027</p>
          <div className="ornament" aria-hidden="true">✧</div>
          <p className="footer-note">Ali &amp; Zara<br />We look forward to celebrating with you.</p>
        </footer>
      </div>
    </>
  );
}
