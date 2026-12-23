import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home').then(m => m.HomePage), title: 'Pathrock | Built for what’s next' },
  { path: 'about', loadComponent: () => import('./pages/about').then(m => m.AboutPage), title: 'About | Pathrock' },
  { path: 'gallery', loadComponent: () => import('./pages/gallery').then(m => m.GalleryPage), title: 'Gallery | Pathrock' },
  { path: 'contact', loadComponent: () => import('./pages/contact').then(m => m.ContactPage), title: 'Contact | Pathrock' },
  { path: '**', redirectTo: '' },
];
