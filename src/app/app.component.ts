import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { FooterComponent } from './shared/footer/footer.component';
import { SitePromoComponent } from './shared/site-promo/site-promo.component';
import { FloatingAdComponent } from './shared/floating-ad/floating-ad.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, SitePromoComponent, FloatingAdComponent],
  template: `
    <div class="min-h-screen flex flex-col justify-between bg-background text-primary selection:bg-amber-200 selection:text-primary">
      <app-navbar />
      <main class="flex-grow">
        <router-outlet />
      </main>
      <app-site-promo />
      <app-footer />
      <app-floating-ad />
    </div>
  `
})
export class AppComponent {}
