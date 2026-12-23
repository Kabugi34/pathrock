import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <a class="skip-link" href="#main-content">Skip to content</a>
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" routerLink="/" aria-label="Pathrock home" (click)="closeMenu()">
          <span class="brand-mark" aria-hidden="true">P<span>.</span></span>
          <span class="brand-name">PATHROCK<small>BUILDERS &amp; CONTRACTORS</small></span>
        </a>
        <button class="menu-toggle" type="button" aria-controls="primary-navigation"
          [attr.aria-expanded]="menuOpen" [attr.aria-label]="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
          (click)="menuOpen = !menuOpen">
          <span></span><span></span>
        </button>
        <nav id="primary-navigation" class="primary-navigation" [class.is-open]="menuOpen" aria-label="Main navigation">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" (click)="closeMenu()">Home</a>
          <a routerLink="/about" routerLinkActive="active" (click)="closeMenu()">About</a>
          <a routerLink="/gallery" routerLinkActive="active" (click)="closeMenu()">Gallery</a>
          <a routerLink="/contact" routerLinkActive="active" (click)="closeMenu()">Contact</a>
        </nav>
        <a class="button button-small header-cta" routerLink="/contact">Start a project <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <main id="main-content"><router-outlet /></main>
    <footer class="site-footer">
      <div class="footer-top">
        <a class="brand brand-light" routerLink="/" aria-label="Pathrock home">
          <span class="brand-mark" aria-hidden="true">P<span>.</span></span>
          <span class="brand-name">PATHROCK<small>BUILDERS &amp; CONTRACTORS</small></span>
        </a>
        <p>Grounded in experience.<br>Built for what's next.</p>
        <a class="footer-contact" routerLink="/contact">Let's build together <span aria-hidden="true">↗</span></a>
      </div>
      <div class="footer-bottom">
        <span>© {{ year }} Pathrock General Builders &amp; General Contractors Ltd.</span>
        <span>Kenya</span>
        <a href="tel:+254722723490">+254 722 723 490</a>
      </div>
    </footer>
  `,
})
export class App {
  readonly year = new Date().getFullYear();
  menuOpen = false;

  closeMenu(): void {
    this.menuOpen = false;
  }
}
