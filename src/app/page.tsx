"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Loader logic
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShowLoader(false);
    } else {
      const loaderText = document.querySelector('.loader-text');
      const loaderOrbs = document.querySelector('.loader-orbs');
      const loader = document.getElementById('loader');
      
      if (loaderText && loaderOrbs && loader) {
        document.body.style.overflow = 'hidden';
        
        setTimeout(() => {
          loaderText.classList.add('exit');
          setTimeout(() => {
            loaderOrbs.classList.add('exit');
            loader.classList.add('exit');
            setTimeout(() => {
              setShowLoader(false);
              document.body.style.overflow = '';
            }, 1000);
          }, 300);
        }, 2400);
      } else {
        setShowLoader(false);
      }
    }

    // Cursor logic
    const cursor = document.getElementById('cursor');
    let reqId: number;
    let cx = 0, cy = 0, tx = 0, ty = 0;
    
    const onMouseMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    if (cursor) {
      cx = window.innerWidth / 2;
      cy = window.innerHeight / 2;
      tx = cx;
      ty = cy;

      const animateCursor = () => {
        cx += (tx - cx) * 0.12;
        cy += (ty - cy) * 0.12;
        cursor.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
        reqId = requestAnimationFrame(animateCursor);
      };

      document.addEventListener('mousemove', onMouseMove, { passive: true });
      reqId = requestAnimationFrame(animateCursor);

      const onMouseLeave = () => cursor.classList.add('hidden');
      const onMouseEnter = () => cursor.classList.remove('hidden');
      
      document.addEventListener('mouseleave', onMouseLeave);
      document.addEventListener('mouseenter', onMouseEnter);

      // Expand cursor on links
      const links = document.querySelectorAll('a, button, .q-card');
      const onLinkHover = () => cursor.classList.add('expand');
      const onLinkLeave = () => cursor.classList.remove('expand');
      
      links.forEach(link => {
        link.addEventListener('mouseenter', onLinkHover);
        link.addEventListener('mouseleave', onLinkLeave);
      });

      return () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseleave', onMouseLeave);
        document.removeEventListener('mouseenter', onMouseEnter);
        cancelAnimationFrame(reqId);
        links.forEach(link => {
          link.removeEventListener('mouseenter', onLinkHover);
          link.removeEventListener('mouseleave', onLinkLeave);
        });
      };
    }
  }, []);

  useEffect(() => {
    // Nav scroll & progress logic
    const onScroll = () => {
      const scrolled = window.scrollY;
      const height = window.innerHeight;
      const progress = Math.min(Math.max(scrolled / height, 0), 1);
      setScrollProgress(progress);

      // Parallax effect
      document.querySelectorAll('.parallax').forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed') || '0.1');
        const yPos = -(scrolled * speed);
        (el as HTMLElement).style.transform = `translateY(${yPos}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Reveal logic
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal, .clip-reveal').forEach(el => {
      observer.observe(el);
    });

    // Q-card active logic
    const qCards = document.querySelectorAll('.q-card');
    qCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        qCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      });
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* LOADER */}
      {showLoader && (
        <div id="loader">
          <div className="loader-orbs">
            <div className="l-orb l-orb-1"></div>
            <div className="l-orb l-orb-2"></div>
            <div className="l-orb l-orb-3"></div>
          </div>
          <p className="loader-text">hello india</p>
        </div>
      )}

      {/* CURSOR */}
      <div id="cursor"></div>

      {/* NAV */}
      <nav id="nav">
        <a href="#" className="nav-logo">
          <img src="/logo.png" alt="House On Arts" />
        </a>
        <div className="nav-languages">
          <span className="active">I</span>
          <span>EN</span>
          <span>HI</span>
        </div>
        <ul className="nav-links-vertical">
          <li><a href="#house" className="nav-link-vertical">House</a></li>
          <li><a href="#philosophy" className="nav-link-vertical">Philosophy</a></li>
          <li><a href="#difference" className="nav-link-vertical">Difference</a></li>
          <li><a href="#experience" className="nav-link-vertical">Experience</a></li>
          <li><a href="#contact" className="nav-link-vertical">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <div className="hero-scroll-wrapper">
        <section className="hero" id="hero">
          
          <div 
            className="hero-liquid-bg"
            style={{
              transform: `scale(${1 + scrollProgress * 0.2})`,
            }}
          ></div>

          <div 
            className="hero-sphere" 
            aria-hidden="true" 
            style={{ 
              transform: `scale(${1 + scrollProgress * 0.3}) translate(-50%, -50%)`,
            }}
          ></div>

          <div className="hero-canvas">
            <div className="hero-noise"></div>
          </div>

          {/* Small dot center above text */}
          <div 
            className="hero-dot" 
            aria-hidden="true"
            style={{ opacity: 1 - scrollProgress * 3 }}
          ></div>

          {/* Center text */}
          <div 
            className="hero-inner"
            style={{
              opacity: 1 - scrollProgress * 2.5,
              transform: `translateY(${-scrollProgress * 120}px)`,
            }}
          >
            <h1 className="hero-title">
              Freedom Heard.
            </h1>
          </div>

          {/* Scroll spinner bottom-left */}
          <div className="scroll-ring" style={{ opacity: Math.max(0, 1 - scrollProgress * 3) }}>
            <svg viewBox="0 0 80 80" width={80} height={80} aria-hidden="true">
              <defs>
                <path id="cp" d="M40,40 m-26,0 a26,26 0 1,1 52,0 a26,26 0 1,1 -52,0"/>
              </defs>
              <text><textPath href="#cp">SCROLL DOWN · SCROLL DOWN ·</textPath></text>
            </svg>
          </div>

        </section>
      </div>

      {/* TICKER */}
      <div className="ticker-band" aria-hidden="true">
        <div className="ticker-track">
          <span className="ticker-item">Every agency promised creativity<span className="ticker-dot"></span></span>
          <span className="ticker-item">So why does every brand look the same<span className="ticker-dot"></span></span>
          <span className="ticker-item">More reels · more posts · more deliverables<span className="ticker-dot"></span></span>
          <span className="ticker-item">Less meaning<span className="ticker-dot"></span></span>
          <span className="ticker-item">Content isn't the problem · Clarity is<span className="ticker-dot"></span></span>
          <span className="ticker-item">Every agency promised creativity<span className="ticker-dot"></span></span>
          <span className="ticker-item">So why does every brand look the same<span className="ticker-dot"></span></span>
          <span className="ticker-item">More reels · more posts · more deliverables<span className="ticker-dot"></span></span>
          <span className="ticker-item">Less meaning<span className="ticker-dot"></span></span>
          <span className="ticker-item">Content isn't the problem · Clarity is<span className="ticker-dot"></span></span>
        </div>
      </div>

      {/* CLARITY EDITORIAL */}
      <section className="clarity-section">
        <div className="clarity-inner">
          <div>
            <div className="section-tag reveal">04 — The House</div>
            <h2>
              <div className="clip-reveal"><div className="clip-reveal-inner">A different</div></div>
              <div className="clip-reveal"><div className="clip-reveal-inner">kind of</div></div>
              <div className="clip-reveal"><div className="clip-reveal-inner">structure.</div></div>
            </h2>
          </div>
          <div className="clarity-right">
            <p className="reveal reveal-delay-1">We didn't build another agency. We built a house — where every discipline connects into one coherent ecosystem.</p>
            <p className="big-statement reveal reveal-delay-2">No silos. No handoffs that lose the plot. One house. One story. Many minds.</p>
          </div>
        </div>
      </section>

      {/* THE HOUSE (DARK) */}
      <section className="house-section" id="house">
        <div className="house-bg-text parallax" data-speed="0.25" aria-hidden="true">HOUSE</div>
        <div className="house-inner">
          <div className="section-tag light reveal">04 — The House</div>
          <h2 className="house-headline">
            <div className="clip-reveal"><div className="clip-reveal-inner">We built</div></div>
            <div className="clip-reveal"><div className="clip-reveal-inner"><em>a house.</em></div></div>
          </h2>

          <div className="roles-grid">
            <div className="role-cell reveal reveal-delay-1">
              <div className="role-num">01</div>
              <div className="role-name">Strategists</div>
            </div>
            <div className="role-cell reveal reveal-delay-2">
              <div className="role-num">02</div>
              <div className="role-name">Storytellers</div>
            </div>
            <div className="role-cell reveal reveal-delay-3">
              <div className="role-num">03</div>
              <div className="role-name">Filmmakers</div>
            </div>
            <div className="role-cell reveal reveal-delay-1">
              <div className="role-num">04</div>
              <div className="role-name">Designers</div>
            </div>
            <div className="role-cell reveal reveal-delay-2">
              <div className="role-num">05</div>
              <div className="role-name">Creative Directors</div>
            </div>
            <div className="role-cell reveal reveal-delay-3">
              <div className="role-num">06</div>
              <div className="role-name">Writers</div>
            </div>
            <div className="role-cell reveal reveal-delay-1">
              <div className="role-num">07</div>
              <div className="role-name">Growth Thinkers</div>
            </div>
            <div className="role-cell reveal reveal-delay-2">
              <div className="role-num">08</div>
              <div className="role-name">Psychology</div>
            </div>
            <div className="role-cell reveal reveal-delay-3">
              <div className="role-num">09</div>
              <div className="role-name">Branding</div>
            </div>
          </div>

          <p className="house-closing reveal">Everything connects into one ecosystem. One house. One story. Many minds.</p>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="philosophy-section" id="philosophy">
        <div className="philosophy-inner">
          <div className="section-tag reveal">05 — Our Philosophy</div>
          <h2 className="philosophy-headline reveal reveal-delay-1">
            People don't remember businesses.<br/>
            They remember how those businesses<br/>made them feel.
          </h2>
        </div>
        <div className="word-ticker">
          <div className="word-track" aria-hidden="true">
            <span className="word-item">Feeling<span className="word-diamond">✦</span></span>
            <span className="word-item">Emotion<span className="word-diamond">✦</span></span>
            <span className="word-item">Memory<span className="word-diamond">✦</span></span>
            <span className="word-item">Trust<span className="word-diamond">✦</span></span>
            <span className="word-item">Identity<span className="word-diamond">✦</span></span>
            <span className="word-item">Growth<span className="word-diamond">✦</span></span>
            <span className="word-item">Feeling<span className="word-diamond">✦</span></span>
            <span className="word-item">Emotion<span className="word-diamond">✦</span></span>
            <span className="word-item">Memory<span className="word-diamond">✦</span></span>
            <span className="word-item">Trust<span className="word-diamond">✦</span></span>
            <span className="word-item">Identity<span className="word-diamond">✦</span></span>
            <span className="word-item">Growth<span className="word-diamond">✦</span></span>
          </div>
        </div>
      </section>

      {/* DIFFERENCE (DARK) */}
      <section className="difference-section" id="difference">
        <div className="difference-inner">
          <div className="section-tag light reveal">06 — The Difference</div>
          <div className="diff-grid">
            <div className="diff-col typical-col">
              <div className="diff-label reveal">Typical Agencies — Focus on</div>
              <ul className="diff-list">
                <li className="reveal reveal-delay-1">Content</li>
                <li className="reveal reveal-delay-2">Deliverables</li>
                <li className="reveal reveal-delay-3">Monthly calendars</li>
                <li className="reveal reveal-delay-1">Posting frequency</li>
                <li className="reveal reveal-delay-2">Following trends</li>
                <li className="reveal reveal-delay-3">Looking like competitors</li>
              </ul>
            </div>
            <div className="diff-col house-col">
              <div className="diff-label reveal">House On Arts — Starts with</div>
              <ul className="diff-list">
                <li className="reveal reveal-delay-1">Brand</li>
                <li className="reveal reveal-delay-2">Story</li>
                <li className="reveal reveal-delay-3">Identity</li>
                <li className="reveal reveal-delay-1">Psychology</li>
                <li className="reveal reveal-delay-2">Positioning &amp; Emotion</li>
                <li className="reveal reveal-delay-3">Strategy — then content.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="experience-section" id="experience">
        <div className="experience-inner">
          <div className="section-tag reveal">07 — Founder Experience</div>
          <h2 className="experience-headline">
            <div className="clip-reveal"><div className="clip-reveal-inner">Built by people</div></div>
            <div className="clip-reveal"><div className="clip-reveal-inner">who've worked with.</div></div>
          </h2>
          <div className="brands-carousel reveal">
            <div className="carousel-track">
              <div className="carousel-card"><div className="c-name">Nothing Before Coffee</div><div className="c-sector">F&amp;B</div></div>
              <div className="carousel-card"><div className="c-name">LaFresko</div><div className="c-sector">Hospitality</div></div>
              <div className="carousel-card"><div className="c-name">Shott India</div><div className="c-sector">Retail</div></div>
              <div className="carousel-card"><div className="c-name">Cyber Detectives</div><div className="c-sector">Technology</div></div>
              <div className="carousel-card"><div className="c-name">The Waffle Co.</div><div className="c-sector">F&amp;B</div></div>
              <div className="carousel-card"><div className="c-name">Ola Electric</div><div className="c-sector">Mobility</div></div>
              <div className="carousel-card"><div className="c-name">Radio Mirchi</div><div className="c-sector">Media</div></div>
              <div className="carousel-card"><div className="c-name">Chai Partner</div><div className="c-sector">F&amp;B</div></div>
            </div>
          </div>
          <p className="experience-footnote reveal">Our founders have contributed to projects with these brands.</p>
        </div>
      </section>

      {/* PROMISES (DARK) */}
      <section className="promises-section">
        <div className="promises-inner">
          <div className="section-tag light reveal">08 — Our Conditions</div>
          <h2 className="promises-headline">
            <div className="clip-reveal"><div className="clip-reveal-inner">Not terms.</div></div>
            <div className="clip-reveal"><div className="clip-reveal-inner">Promises.</div></div>
          </h2>
          <p className="promises-sub reveal">Why clients love working with us.</p>
          <ul className="promise-list">
            <li className="promise-item reveal">
              <span className="p-num">01</span>
              <div>
                <div className="p-text">No long-term lock-ins.</div>
                <div className="p-detail">If we're not creating value, you can walk away.</div>
              </div>
            </li>
            <li className="promise-item reveal reveal-delay-1">
              <span className="p-num">02</span>
              <div>
                <div className="p-text">Strategy before content.</div>
                <div className="p-detail">We don't recommend content just to fill calendars.</div>
              </div>
            </li>
            <li className="promise-item reveal reveal-delay-2">
              <span className="p-num">03</span>
              <div>
                <div className="p-text">Radical honesty over easy answers.</div>
                <div className="p-detail">You'll always know why we're making every creative decision.</div>
              </div>
            </li>
            <li className="promise-item reveal reveal-delay-3">
              <span className="p-num">04</span>
              <div>
                <div className="p-text">Fewer brands. Full attention.</div>
                <div className="p-detail">Your success matters more than our retainers.</div>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* THE QUESTION */}
      <section className="question-section">
        <div className="question-inner">
          <div className="q-card reveal">
            <div className="q-label">Most agencies ask</div>
            <div className="q-text">"What should we post next?"</div>
          </div>
          <div className="q-card active reveal reveal-delay-2">
            <div className="q-label">House On Arts asks</div>
            <div className="q-text">"What should people remember years from now?"</div>
          </div>
        </div>
      </section>

      {/* CLOSING DARK FRAME */}
      <section className="closing-section" id="contact">
        <div className="closing-orb-1"></div>
        <div className="closing-orb-2"></div>
        <div className="closing-inner">
          <p className="closing-eyebrow reveal">10 — Or...</p>
          <h2 className="closing-headline">
            <div className="clip-reveal"><div className="clip-reveal-inner">If your brand</div></div>
            <div className="clip-reveal"><div className="clip-reveal-inner">disappeared</div></div>
            <div className="clip-reveal"><div className="clip-reveal-inner">tomorrow…</div></div>
          </h2>
          <p className="closing-question reveal">Would anyone notice? Or would they simply scroll to the next one?</p>
          <a href="mailto:houseonarts@gmail.com" className="cta-pill reveal">
            Book a Discovery Call
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-brand-name">House On Arts</div>
              <div className="footer-tagline">We build brands people remember.</div>
            </div>
            <div className="footer-cols">
              <div className="footer-col">
                <h4>Visit</h4>
                <a href="#house">House</a>
                <a href="#philosophy">Philosophy</a>
                <a href="#difference">Difference</a>
                <a href="#experience">Experience</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="footer-col">
                <h4>Social</h4>
                <a href="#">Instagram — Coming Soon</a>
              </div>
              <div className="footer-col">
                <h4>Contact</h4>
                <a href="mailto:houseonarts@gmail.com">houseonarts@gmail.com</a>
                <a href="tel:+919586588658">+91 9586 588 658</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-copy">© 2026 House On Arts</span>
            <span className="footer-made">Made with intention</span>
          </div>
        </div>
      </footer>
    </>
  );
}
