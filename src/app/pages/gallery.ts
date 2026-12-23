import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-gallery',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="wrap page-hero-inner"><p class="eyebrow eyebrow-light">A CLOSER LOOK AT CONSTRUCTION</p><h1>Work made<br><em>to matter.</em></h1><p class="hero-copy">Project photographs featured in the Pathrock company profile.</p></div>
      <span class="page-hero-label">SELECTED COMPANY PHOTOGRAPHS</span>
    </section>

    <section class="gallery wrap section-pad" aria-labelledby="gallery-title">
      <div class="gallery-head"><div><p class="eyebrow">01 <span aria-hidden="true">/</span> IN FOCUS</p><h2 id="gallery-title">From the <em>site.</em></h2></div><p class="body-copy">A closer look at construction and residential photographs supplied with the company profile.</p></div>
      <div class="gallery-grid">
        <figure class="gallery-card gallery-card-featured"><div class="gallery-image"><img src="/images/company/project-under-construction.jpg" alt="Concrete frame of a multi-storey building under construction" width="636" height="402" loading="lazy"></div><figcaption><span>01 <i>/</i> CONSTRUCTION</span><strong>Concrete frame</strong></figcaption></figure>
        <figure class="gallery-card"><div class="gallery-image"><img src="/images/company/residential-building.jpg" alt="Residential building project photographed for the company profile" width="719" height="248" loading="lazy"></div><figcaption><span>02 <i>/</i> RESIDENTIAL</span><strong>Residential building</strong></figcaption></figure>
        <figure class="gallery-card"><div class="gallery-image"><img src="/images/company/high-rise-construction.jpg" alt="High-rise concrete construction project" width="392" height="626" loading="lazy"></div><figcaption><span>03 <i>/</i> CONSTRUCTION</span><strong>High-rise construction</strong></figcaption></figure>
        <figure class="gallery-card"><div class="gallery-image"><img src="/images/company/timber-frame-home.jpg" alt="Timber-frame residential building under construction" width="526" height="374" loading="lazy"></div><figcaption><span>04 <i>/</i> RESIDENTIAL</span><strong>Timber-frame building</strong></figcaption></figure>
      </div>
    </section>

    <section class="cta-band"><div class="wrap cta-inner"><div><p class="eyebrow">YOUR IDEA COULD BE NEXT</p><h2>Let's discuss your project.</h2></div><a class="button button-dark" routerLink="/contact">Start a conversation <span aria-hidden="true">↗</span></a></div></section>
  `,
})
export class GalleryPage {}
