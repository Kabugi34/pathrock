import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="wrap page-hero-inner"><p class="eyebrow eyebrow-light">A LITTLE ABOUT US</p><h1>Built on<br><em>practical expertise.</em></h1><p class="hero-copy">Grounded in experience. Driven by quality. Here for the people who build with us.</p></div>
      <span class="page-hero-label">PATHROCK <span aria-hidden="true">·</span> ESTABLISHED 2012</span>
    </section>

    <section class="about-story wrap section-pad" aria-labelledby="story-title">
      <div><p class="eyebrow">01 <span aria-hidden="true">/</span> OUR STORY</p><h2 id="story-title">Better places.<br><em>Built together.</em></h2></div>
      <div>
        <p class="body-copy">Pathrock General Builders &amp; General Contractors Limited was established on 6 September 2012 in Kenya. The company brings together experienced professionals and skilled technicians to deliver building and construction solutions tailored to each client's needs.</p>
        <p class="body-copy">From early planning through construction and handover, the team focuses on clear communication, considered problem-solving and quality workmanship. The company's work spans renovations, residential, commercial, institutional and educational buildings, as well as healthcare, industrial and infrastructure projects.</p>
        <div class="values" aria-label="Company values">
          <div><span>01</span><strong>Integrity</strong></div><div><span>02</span><strong>Professionalism</strong></div><div><span>03</span><strong>Innovation</strong></div><div><span>04</span><strong>Reliability</strong></div>
        </div>
      </div>
    </section>

    <section class="about-image" aria-label="Pathrock project photograph">
      <img src="/images/company/residential-building.jpg" alt="Completed residential building photographed for the Pathrock company profile" width="719" height="248" loading="lazy">
      <span>PROJECT PHOTOGRAPH <span aria-hidden="true">·</span> PATHROCK COMPANY PROFILE</span>
    </section>

    <section class="mission wrap section-pad" aria-labelledby="mission-title">
      <p class="eyebrow">02 <span aria-hidden="true">/</span> WHAT GUIDES US</p>
      <div class="mission-grid">
        <article><span>OUR MISSION</span><h2 id="mission-title">To be regional champions in reliable and cost-effective building and construction solutions.</h2></article>
        <article><span>OUR VISION</span><h2>To improve people's social and economic wellbeing through affordable, innovative and reliable building solutions.</h2></article>
      </div>
    </section>

    <section class="team-section section-pad" aria-labelledby="team-title">
      <div class="wrap">
        <div class="section-heading team-heading"><div><p class="eyebrow">03 <span aria-hidden="true">/</span> THE PEOPLE BEHIND THE WORK</p><h2 id="team-title">Meet the<br><em>Pathrock team.</em></h2></div><p class="body-copy">The company profile introduces the leadership team guiding Pathrock's work and client relationships.</p></div>
        <div class="team-grid">
          <article class="team-card"><div class="team-photo"><img src="/images/company/patrick-wambugu-wangeci.jpg" alt="Patrick Wambugu Wangeci" width="720" height="720" loading="lazy"></div><div class="team-caption"><h3>Patrick Wambugu Wangeci</h3><p>Director</p></div></article>
          <article class="team-card"><div class="team-photo"><img src="/images/company/joseph-mureithi-wangechi.jpg" alt="Joseph Mureithi Wangechi" width="575" height="588" loading="lazy"></div><div class="team-caption"><h3>Joseph Mureithi Wangechi</h3><p>Director</p></div></article>
          <article class="team-card"><div class="team-photo"><img src="/images/company/kibanya-julius.jpg" alt="Kibanya Julius" width="667" height="667" loading="lazy"></div><div class="team-caption"><h3>Kibanya Julius</h3><p>Head of Marketing</p></div></article>
          <article class="team-card"><div class="team-photo"><img src="/images/company/zachary-karechu-muthumbi.jpg" alt="Zachary Karechu Muthumbi" width="209" height="225" loading="lazy"></div><div class="team-caption"><h3>Zachary Karechu Muthumbi</h3><p>Head of Marketing</p></div></article>
        </div>
      </div>
    </section>

    <section class="cta-band"><div class="wrap cta-inner"><div><p class="eyebrow">LET'S BUILD SOMETHING MEANINGFUL</p><h2>Good projects start with a conversation.</h2></div><a class="button button-dark" routerLink="/contact">Get in touch <span aria-hidden="true">↗</span></a></div></section>
  `,
})
export class AboutPage {}
