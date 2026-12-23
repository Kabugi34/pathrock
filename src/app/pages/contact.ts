import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  template: `
    <section class="page-hero">
      <div class="wrap page-hero-inner"><p class="eyebrow eyebrow-light">TELL US WHAT YOU'RE PLANNING</p><h1>Let's talk about<br><em>your project.</em></h1><p class="hero-copy">A new build, an upgrade or an idea taking shape - we're ready to hear about it.</p></div>
      <span class="page-hero-label">WE'RE HERE TO HELP</span>
    </section>

    <section class="contact wrap section-pad" aria-labelledby="contact-title">
      <div class="contact-intro"><p class="eyebrow">01 <span aria-hidden="true">/</span> REACH OUR TEAM</p><h2 id="contact-title">Good things<br>start with <em>hello.</em></h2><p class="body-copy">Contact Pathrock by phone or email to discuss your building and construction needs.</p></div>
      <div class="contact-details">
        <a href="tel:+254722723490"><span>CALL US</span><strong>+254 722 723 490</strong><i aria-hidden="true">↗</i></a>
        <a href="tel:+254720962656"><span>ALSO REACH US</span><strong>+254 720 962 656</strong><i aria-hidden="true">↗</i></a>
        <a href="tel:+254735962656"><span>ALSO REACH US</span><strong>+254 735 962 656</strong><i aria-hidden="true">↗</i></a>
        <a href="mailto:pathrockbuildersltd@gmail.com"><span>EMAIL</span><strong>pathrockbuildersltd@gmail.com</strong><i aria-hidden="true">↗</i></a>
        <div class="contact-location"><span>OFFICE</span><strong>Njengi Plaza<br>Limuru Town, Kenya</strong></div>
      </div>
    </section>

    <section class="company-details" aria-labelledby="company-details-title">
      <div class="wrap company-details-inner"><div><p class="eyebrow eyebrow-light">PATHROCK GENERAL BUILDERS &amp; GENERAL CONTRACTORS LIMITED</p><h2 id="company-details-title">Established in 2012.<br>Ready for what's next.</h2></div><dl><div><dt>Company PIN</dt><dd>A004108494Y</dd></div><div><dt>VAT number</dt><dd>0174470A</dd></div></dl></div>
    </section>
  `,
})
export class ContactPage {}
