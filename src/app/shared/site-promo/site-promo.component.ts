import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCT_OFFERS, SERVICE_OFFERS } from '../../core/data/offer-data';

@Component({
  selector: 'app-site-promo',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="bg-amber-400 border-y border-amber-500">
      <div class="max-w-6xl mx-auto px-6 py-8">
        <div class="grid md:grid-cols-2 gap-4">
          <div class="rounded-2xl bg-slate-950 text-white p-6">
            <span class="text-xs font-semibold uppercase tracking-wider text-amber-300">Featured Product</span>
            <h2 class="font-display text-xl font-bold mt-2">All BlindMonk Products</h2>
            <p class="text-slate-300 text-sm leading-relaxed mt-2">
              Explore our live products and upcoming product portfolio.
            </p>
            <ul class="grid sm:grid-cols-2 gap-x-4 gap-y-2 mt-5 text-sm">
              @for (product of products; track product.name) {
                <li>
                  @if (product.external) {
                    <a [href]="product.url" target="_blank" rel="noopener noreferrer" class="text-slate-200 hover:text-amber-300 transition">
                      {{ product.name }} →
                    </a>
                  } @else {
                    <a [routerLink]="product.url" class="text-slate-200 hover:text-amber-300 transition">
                      {{ product.name }} →
                    </a>
                  }
                </li>
              }
            </ul>
          </div>

          <div class="rounded-2xl bg-white text-slate-950 p-6">
            <span class="text-xs font-semibold uppercase tracking-wider text-amber-700">Featured Service</span>
            <h2 class="font-display text-xl font-bold mt-2">All BlindMonk Services</h2>
            <p class="text-slate-600 text-sm leading-relaxed mt-2">
              Browse every custom engineering, automation, security, and hiring service.
            </p>
            <ul class="grid sm:grid-cols-2 gap-x-4 gap-y-2 mt-5 text-sm">
              @for (service of services; track service.slug) {
                <li>
                  <a [routerLink]="['/software/services', service.slug]" class="text-slate-700 hover:text-amber-700 transition">
                    {{ service.name }} →
                  </a>
                </li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>
  `
})
export class SitePromoComponent {
  products = PRODUCT_OFFERS;
  services = SERVICE_OFFERS;
}
