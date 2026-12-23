import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <section class="hero">
      <div class="hero-photo" aria-hidden="true"></div>
      <div class="hero-shade" aria-hidden="true"></div>
      <div class="wrap hero-content">
        <p class="eyebrow eyebrow-light">PATHROCK GENERAL BUILDERS <span aria-hidden="true">·</span> EST. 2012</p>
        <h1>Built for<br>what's <em>next.</em></h1>
        <p class="hero-copy">Thoughtful construction. Lasting value. We bring your vision to life, from early planning to final handover.</p>
        <div class="hero-actions">
          <a class="button" routerLink="/contact">Start a project <span aria-hidden="true">↗</span></a>
          <a class="text-link light-link" routerLink="/about">Discover Pathrock <span aria-hidden="true">→</span></a>
        </div>
        <span class="hero-caption">BUILDING WITH PURPOSE <span aria-hidden="true">·</span> KENYA</span>
      </div>
    </section>

    <section class="intro wrap section-pad" aria-labelledby="intro-title">
      <div class="intro-image image-frame">
        <img src="/images/company/project-under-construction.jpg" alt="An active multi-storey construction project from the Pathrock company profile" width="636" height="402" fetchpriority="high">
        <span class="image-tag">FROM THE COMPANY PROFILE</span>
      </div>
      <div class="intro-copy">
        <p class="eyebrow">01 <span aria-hidden="true">/</span> WHO WE ARE</p>
        <h2 id="intro-title">Practical expertise.<br><em>Built on quality.</em></h2>
        <p class="body-copy">Established in 2012, Pathrock brings experienced construction professionals and skilled technicians together to deliver reliable building solutions tailored to each client.</p>
        <a class="text-link" routerLink="/about">More about Pathrock <span aria-hidden="true">→</span></a>
        <div class="stat-row" aria-label="Pathrock company details">
          <div><strong>2012</strong><small>ESTABLISHED</small></div>
          <div><strong>04</strong><small>CORE SERVICES</small></div>
          <div><strong>KENYA</strong><small>BASED IN</small></div>
        </div>
      </div>
    </section>

    <section class="approach section-pad" aria-labelledby="services-title">
      <div class="wrap">
        <div class="section-heading">
          <div><p class="eyebrow">02 <span aria-hidden="true">/</span> FROM PLAN TO HANDOVER</p><h2 id="services-title">Good work starts<br><em>with a clear plan.</em></h2></div>
          <p class="body-copy">One accountable team supporting your project from the first conversations through construction and closeout.</p>
        </div>
        <div class="service-grid">
          <article class="service-card"><span class="service-no">01</span><h3>Pre-construction</h3><p>Value engineering, site and constructability input, cost planning and scheduling before work begins.</p><a routerLink="/about" aria-label="Read more about pre-construction">Learn more <span aria-hidden="true">↗</span></a></article>
          <article class="service-card"><span class="service-no">02</span><h3>General contracting</h3><p>Coordinated procurement and day-to-day site delivery with attention to safety, quality and schedule.</p><a routerLink="/about" aria-label="Read more about general contracting">Learn more <span aria-hidden="true">↗</span></a></article>
          <article class="service-card"><span class="service-no">03</span><h3>Construction management</h3><p>Planning and design input, on-site supervision and clear progress reporting from start to finish.</p><a routerLink="/about" aria-label="Read more about construction management">Learn more <span aria-hidden="true">↗</span></a></article>
          <article class="service-card"><span class="service-no">04</span><h3>Design &amp; build</h3><p>A cohesive design and construction team, with a clear line of communication through delivery.</p><a routerLink="/about" aria-label="Read more about design and build">Learn more <span aria-hidden="true">↗</span></a></article>
        </div>
      </div>
    </section>

    <section class="capabilities wrap section-pad" aria-labelledby="capabilities-title">
      <div class="section-heading">
        <div><p class="eyebrow">03 <span aria-hidden="true">/</span> HOW WE WORK</p><h2 id="capabilities-title">Care in the details.<br><em>Clarity at every step.</em></h2></div>
        <p class="body-copy">The company profile highlights a practical approach to technology, safety and environmental care throughout construction.</p>
      </div>
      <div class="capability-grid">
        <article><span class="capability-icon" aria-hidden="true">01</span><h3>Building information modeling</h3><p>Pathrock describes using BIM to support planning, design coordination, quantity take-offs, construction sequencing and facilities management.</p></article>
        <article><span class="capability-icon" aria-hidden="true">02</span><h3>Safety-led delivery</h3><p>Daily planning, ongoing inspections, team training and safety meetings are part of the company profile's stated safety approach.</p></article>
        <article><span class="capability-icon" aria-hidden="true">03</span><h3>Responsible site practices</h3><p>Site erosion controls and construction waste separation are among the environmental practices described in the profile.</p></article>
      </div>
    </section>

    <section class="project-feature" aria-labelledby="project-title">
      <div class="feature-photo" aria-hidden="true"></div>
      <div class="feature-panel wrap">
        <p class="eyebrow eyebrow-light">04 <span aria-hidden="true">/</span> CONSTRUCTION IN FOCUS</p>
        <h2 id="project-title">Made with care.<br><em>Made to endure.</em></h2>
        <p>Explore project photographs from the company profile, including building construction, residential work and a timber-frame home.</p>
        <a class="button button-light" routerLink="/gallery">View company projects <span aria-hidden="true">↗</span></a>
      </div>
      <span class="feature-note">DESIGN <span aria-hidden="true">·</span> DELIVERY <span aria-hidden="true">·</span> DETAIL</span>
    </section>

    <section class="cta-band">
      <div class="wrap cta-inner"><div><p class="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Have a project in mind?</h2></div><a class="button button-dark" routerLink="/contact">Let's talk about it <span aria-hidden="true">↗</span></a></div>
    </section>
  `,
})
export class HomePage {}
