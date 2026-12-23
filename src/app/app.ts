import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <header class="site-header">
      <a class="brand" routerLink="/" aria-label="Pathrock home"><span class="brand-mark">P<span>·</span></span><span class="brand-name">PATHROCK<small>BUILDERS & CONTRACTORS</small></span></a>
      <nav aria-label="Main navigation"><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a><a routerLink="/about" routerLinkActive="active">About</a><a routerLink="/gallery" routerLinkActive="active">Gallery</a><a routerLink="/contact" routerLinkActive="active">Contact</a></nav>
      <a class="button button-small header-cta" routerLink="/contact">Start a project <span>↗</span></a>
    </header>
    <main><router-outlet /></main>
    <footer class="site-footer">
      <div class="footer-top"><a class="brand brand-light" routerLink="/"><span class="brand-mark">P<span>·</span></span><span class="brand-name">PATHROCK<small>BUILDERS & CONTRACTORS</small></span></a><p>Grounded in experience.<br>Built for what’s next.</p><a class="footer-contact" href="mailto:pathrockbuildersltd@gmail.com">Let’s build together <span>↗</span></a></div>
      <div class="footer-bottom"><span>© {{ year }} Pathrock General Builders & General Contractors Ltd.</span><span>Nairobi · Kenya</span><a href="tel:+254722723490">+254 722 723 490</a></div>
    </footer>
  `,
})
export class App { readonly year = new Date().getFullYear(); }
