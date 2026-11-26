import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  X,
  Info,
  Star,
  Smile,
  CircleHelp,
  Lightbulb,
  Wallet,
  Users,
  Bell,
  MonitorSmartphone,
  Funnel,
  CalendarDays,
  Sparkles,
  Check,
  Plus,
  Minus,
  Mail,
} from 'lucide-react';
import { site, artwork, asset } from './content';
import { faqs, privacy } from './reference-copy';
const Image = ({ file, alt = '', className = '', ...rest }) => (
  <img src={asset(file)} alt={alt} className={className} {...rest} />
);
function Phone({ screen = artwork.feed, className = '' }) {
  return (
    <div className={`phone ${className}`}>
      <Image file={artwork.frame} className="phone-frame" />
      <Image file={screen} className="phone-screen" alt="Capable app preview" />
      <Image file={artwork.camera} className="phone-camera" />
    </div>
  );
}
function Header({ home }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return (
    <header className="site-header">
      <a href={home ? '#hero' : './'} aria-label={`${site.name} home`}>
        <Image file={site.logo} alt={site.name} className="logo" />
      </a>
      <nav
        className={open ? 'navigation is-open' : 'navigation'}
        aria-label="Main navigation"
        id="main-navigation"
      >
        {site.nav.map(([label, id]) => (
          <a key={id} href={`${home ? '' : './'}#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a href="./waitlist" className="button nav-cta">
          Join Waitlist
        </a>
      </nav>
      <a className="button desktop-cta" href="./waitlist">
        Join Waitlist
      </a>
      <button
        className="menu-button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="main-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
function Heading({ data, icon: Icon }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">
        {Icon && <Icon size={20} />} {data.label}
      </span>
      <h2>{data.title}</h2>
      {data.description && <p>{data.description}</p>}
    </div>
  );
}
function Stores() {
  return (
    <div className="store-links">
      <a href={site.googlePlay} target="_blank" rel="noreferrer">
        <Image file="lJ0Bc8PG0lmxJt6UUghhfSV1c.svg" />
        <span>
          <small>Get It On</small>Google Play
        </span>
      </a>
      <a href={site.appStore} target="_blank" rel="noreferrer">
        <Image file="LOcHp0vjgVPOgpED1EtL6zQooFE.svg" />
        <span>
          <small>Download on the</small>App Store
        </span>
      </a>
    </div>
  );
}
function Hero() {
  return (
    <>
      <section className="hero" id="hero">
        <div className="hero-copy">
          <a href="./waitlist" className="announcement">
            <span>New</span>
            {site.announcement}
          </a>
          <h1>{site.title}</h1>
          <p>{site.description}</p>
          <a href="#cta" className="button hero-cta">
            Download App
          </a>
          <p className="hero-note">
            <Info size={18} />
            {site.note}
          </p>
        </div>
        <div className="hero-art">
          <Phone screen={artwork.profile} className="phone-left" />
          <Phone screen={artwork.notifications} className="phone-right" />
          <Phone className="phone-center" />
          <Image file={artwork.liked} className="floating liked" />
          <Image file={artwork.comment} className="floating comment" />
          <Image file={artwork.stats} className="floating stats" />
          <Image file={artwork.edit} className="floating edit" />
        </div>
      </section>
      <div className="trust">
        <p>{site.trust}</p>
        <div className="partner-mask">
          <div className="partner-track">
            {[...artwork.partners, ...artwork.partners].map((f, i) => (
              <Image
                key={i}
                file={f}
                alt={
                  i < 6 ? ['Spectrum', 'Lumina', 'Vortex', 'Velocity', 'Synergy', 'Enigma'][i] : ''
                }
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
function Mission() {
  return (
    <section className="mission container section">
      <h2>{site.mission}</h2>
      <div className="stat-grid">
        {site.stats.map(([n, s, t]) => (
          <div className="stat-card" key={n}>
            <strong>
              {n}
              {s}
            </strong>
            <p>{t}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
function Benefits() {
  return (
    <section className="container section" id="benefits">
      <Heading data={site.benefits} icon={Star} />
      <div className="benefit-grid">
        {site.benefits.items.map(([title, description, icon]) => (
          <article className="benefit-card" key={title}>
            <div className="benefit-icon">
              <Image file={icon} />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
function Features() {
  const icons = [Users, Smile, Bell];
  const advancedIcons = [MonitorSmartphone, Funnel, CalendarDays, Sparkles];
  return (
    <>
      <section className="feature-row container section" id="feature">
        <div>
          <h2 className="key-heading">{site.features.title}</h2>
          <ul className="feature-pills">
            {site.features.items.map((text, i) => {
              const Icon = icons[i];
              return (
                <li key={text}>
                  <Icon size={23} />
                  {text}
                </li>
              );
            })}
          </ul>
          <Stores />
        </div>
        <div className="feature-art">
          <div className="faces">
            {artwork.faces.map((f, i) => (
              <Image key={f} file={f} className={i === 1 ? 'selected' : ''} />
            ))}
          </div>
          <Image
            file="ZFStsyZenB4rzKAiFyMaiG3e1cc.png"
            className="post-preview"
            alt="A personalized feed with photos and community updates"
          />
          <Image file="TBCwILpxd0HCsDYmOE0BVL1pw.svg" className="hand" />
          <Image file="wMNtTO2WB33jvlRZqzGkh2jHspk.svg" className="post-actions" />
        </div>
      </section>
      <section className="feature-row container section advanced">
        <div className="advanced-art">
          <Image
            file="v78LwI0w5Mqfr96XjrPnrWEkbE.svg"
            className="reach-card"
            alt="Audience reach overview"
          />
          <Image
            file="Ecy4KFD2Jzvdv63a1d9jqeVqSk.svg"
            className="message-card"
            alt="Community messages"
          />
        </div>
        <div>
          <h2>{site.advanced.title}</h2>
          <p className="feature-description">{site.advanced.description}</p>
          <ul className="advanced-grid">
            {site.advanced.items.map((t, i) => {
              const Icon = advancedIcons[i];
              return (
                <li key={t}>
                  <span>
                    <Icon size={24} />
                  </span>
                  {t}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
function Steps() {
  return (
    <section className="container section" id="how-to-use">
      <Heading data={site.steps} icon={Lightbulb} />
      <div className="steps-grid">
        {site.steps.items.map(([t, f]) => (
          <article className="step-card" key={t}>
            <h3>{t}</h3>
            <Phone screen={f} />
          </article>
        ))}
      </div>
    </section>
  );
}
function Pricing() {
  const [yearly, setYearly] = useState(false);
  const premium = yearly ? site.pricing.annual : site.pricing.monthly;
  return (
    <section className="pricing section" id="pricing">
      <Heading data={site.pricing} icon={Wallet} />
      <div className="billing-switch" role="group" aria-label="Billing period">
        {['Monthly', 'Yearly'].map((t, i) => (
          <button
            key={t}
            className={yearly === Boolean(i) ? 'active' : ''}
            aria-pressed={yearly === Boolean(i)}
            onClick={() => setYearly(Boolean(i))}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="pricing-grid">
        {[false, true].map((paid) => (
          <article className="price-card" key={String(paid)}>
            {paid && (
              <span className="saving">
                Save{' '}
                {Number(((1 - site.pricing.annual / (site.pricing.monthly * 12)) * 100).toFixed(1))}
                % on Yearly
              </span>
            )}
            <div className="price-summary">
              <h3>{paid ? 'Premium' : 'Free'} Plan</h3>
              <p className="price">
                <strong>
                  {site.pricing.currency}
                  {paid ? Number(premium.toFixed(2)) : 0}
                </strong>
                <span>/per {yearly ? 'year' : 'month'}</span>
              </p>
              <p>
                {paid
                  ? 'Enhanced features for new experience.'
                  : 'Basic access with essential features.'}
              </p>
              <a
                href={`./waitlist?plan=${paid ? 'premium' : 'free'}&billing=${yearly ? 'yearly' : 'monthly'}`}
                className="button"
              >
                Get Started
              </a>
            </div>
            <div className="included">
              <h4>What’s Included</h4>
              <ul>
                {site.pricing.features.map((t, i) => {
                  const unavailable = !paid && [2, 4].includes(i);
                  return (
                    <li key={t} className={unavailable ? 'unavailable' : ''}>
                      <span>
                        <Check size={13} />
                      </span>
                      <span>{t}</span>
                      {unavailable && <span className="sr-only"> (not included)</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Review({ item }) {
  return (
    <article className="review">
      <Image file="cd4JqXSCWYEomNLiZfc2xDexIjk.svg" className="quote" />
      <div className="review-person">
        <Image file={item[2]} alt="" />
        <div>
          {item[0]}
          <Image file="sHo9Ae9vzf31stTljXmrQBuHnw.svg" alt="5 out of 5 stars" />
        </div>
      </div>
      <p>{item[1]}</p>
    </article>
  );
}
function Testimonials() {
  return (
    <section className="container section" id="testimonials">
      <Heading data={site.testimonials} icon={Smile} />
      <div className="reviews-mask">
        {[0, 1].map((row) => {
          const items = site.testimonials.items.slice(row * 4, row * 4 + 4);
          return (
            <div className={`review-track row-${row}`} key={row}>
              {[...items, ...items].map((t, i) => (
                <div key={i} aria-hidden={i >= 4 || undefined}>
                  <Review item={t} />
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
function FAQ() {
  const [active, setActive] = useState([]);
  return (
    <section className="faq section" id="faq">
      <Heading data={site.faq} icon={CircleHelp} />
      <div className="faq-items">
        {faqs.map(([q, a], i) => (
          <article className={`faq-item ${active.includes(i) ? 'expanded' : ''}`} key={q}>
            <h3>
              <button
                aria-expanded={active.includes(i)}
                aria-controls={`answer-${i}`}
                id={`question-${i}`}
                onClick={() =>
                  setActive(active.includes(i) ? active.filter((n) => n !== i) : [...active, i])
                }
              >
                {q}
                <span>{active.includes(i) ? <Minus size={22} /> : <Plus size={22} />}</span>
              </button>
            </h3>
            <div
              id={`answer-${i}`}
              role="region"
              aria-labelledby={`question-${i}`}
              hidden={!active.includes(i)}
            >
              <p>{a}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function CTA() {
  return (
    <section className="cta container section" id="cta">
      <div className="cta-art">
        <Phone />
      </div>
      <h2>{site.cta.title}</h2>
      <p>{site.cta.description}</p>
      <Stores />
    </section>
  );
}
function Footer({ home }) {
  return (
    <footer className="container">
      <div className="contact-divider">
        <a href={`mailto:${site.email}`}>
          <Mail size={20} />
          {site.email}
        </a>
      </div>
      <nav className="footer-nav" aria-label="Footer navigation">
        {site.footerNav.map(([t, id]) => (
          <a href={`${home ? '' : './'}#${id}`} key={id}>
            {t}
          </a>
        ))}
        <a href="./waitlist">Waitlist</a>
      </nav>
      <div className="footer-bottom">
        <a href="https://x.com/Praha37v" target="_blank" rel="noreferrer">
          Template by Praha
        </a>
        <div className="socials">
          {[
            ['G2z0j4V64y4M8ouz7yNi6R4vk.svg', 'LinkedIn', 'https://www.linkedin.com/'],
            ['pi07XEcl0WhZJgYMvg9cF6dv0.svg', 'X', 'https://x.com/'],
            ['c86jg8g5se8Wn97RlRKfKlA3l00.svg', 'Instagram', 'https://www.instagram.com/'],
          ].map(([f, t, url]) => (
            <a href={url} key={t} aria-label={t} target="_blank" rel="noreferrer">
              <Image file={f} />
            </a>
          ))}
        </div>
        <a href="./privacy-policy">Privacy Policy</a>
      </div>
    </footer>
  );
}
function DemoVideo() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <video
        ref={ref}
        controls={playing}
        poster={asset(site.waitlist.poster)}
        src={asset(site.waitlist.video)}
        preload="none"
        playsInline
        onPlay={() => setPlaying(true)}
      />
      {!playing && (
        <button
          className="play-video"
          aria-label="Play video"
          onClick={() => ref.current.play().catch(() => setPlaying(true))}
        >
          <span aria-hidden="true">▶</span>
        </button>
      )}
    </>
  );
}
function Waitlist() {
  const [status, setStatus] = useState(''),
    [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (!site.waitlistEndpoint) {
      setStatus(
        'This preview is not accepting sign-ups yet. Please check back when registration opens.',
      );
      return;
    }
    setBusy(true);
    setStatus('');
    try {
      const response = await fetch(site.waitlistEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: new FormData(e.currentTarget).get('email') }),
      });
      if (!response.ok) throw new Error();
      setStatus('You’re on the list. We’ll be in touch!');
    } catch {
      setStatus('We couldn’t save your email. Please try again.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="waitlist-page">
      <span className="announcement">
        <div className="mini-faces">
          {site.testimonials.items.slice(0, 3).map((t) => (
            <Image file={t[2]} key={t[0]} />
          ))}
        </div>
        {site.waitlist.badge}
      </span>
      <h1>{site.waitlist.title}</h1>
      <p>{site.waitlist.description}</p>
      <form onSubmit={submit}>
        <label className="sr-only" htmlFor="email">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          required
        />
        <button className="button" disabled={busy}>
          {busy ? 'Joining…' : 'Join Waitlist'}
        </button>
      </form>
      <p className="form-status" role="status">
        {status}
      </p>
      <p className="waitlist-note">
        <Info size={18} />
        {site.waitlist.note}
      </p>
      <Countdown />
      <div className="waitlist-media">{site.waitlist.video ? <DemoVideo /> : <Phone />}</div>
    </section>
  );
}
function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!site.launchDate) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  let seconds = site.launchDate
    ? Math.max(0, Math.floor((new Date(site.launchDate).getTime() - now) / 1000))
    : 0;
  const units = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  return (
    <div className="countdown" aria-label="Launch countdown">
      {units.map((n) => String(n).padStart(2, '0')).join(':')}
    </div>
  );
}
function Privacy() {
  return (
    <main className="privacy container">
      <h1>Privacy Policy</h1>
      {privacy.map((block, i) =>
        block.heading ? <h2 key={i}>{block.heading}</h2> : <p key={i}>{block.text}</p>,
      )}
    </main>
  );
}
export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  const waitlist = path.endsWith('/waitlist'),
    policy = path.endsWith('/privacy-policy'),
    home = !waitlist && !policy;
  useEffect(() => {
    document.title = `${waitlist ? 'Join the Waitlist | ' : policy ? 'Privacy Policy | ' : ''}${site.name}`;
  }, [waitlist, policy]);
  return (
    <>
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <Header home={home} />
      <div id="content">
        {home ? (
          <main>
            <Hero />
            <Mission />
            <Benefits />
            <Features />
            <Steps />
            <Pricing />
            <Testimonials />
            <FAQ />
            <CTA />
          </main>
        ) : waitlist ? (
          <main>
            <Waitlist />
            <FAQ />
          </main>
        ) : (
          <Privacy />
        )}
      </div>
      <Footer home={home} />
    </>
  );
}
