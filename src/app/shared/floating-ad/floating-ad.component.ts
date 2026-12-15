import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PRODUCT_OFFERS, SERVICE_OFFERS } from '../../core/data/offer-data';

interface FloatingAd {
  kind: 'Product' | 'Service';
  name: string;
  url: string;
  external: boolean;
  description: string;
  image: string;
}

@Component({
  selector: 'app-floating-ad',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  template: `
    @if (leftAd()) {
      <aside class="hidden lg:block fixed left-4 bottom-24 z-40 w-72 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950 text-white">
        <ng-container *ngTemplateOutlet="adCard; context: { ad: leftAd(), position: 'left' }" />
      </aside>
    }

    @if (rightAd()) {
      <aside class="hidden lg:block fixed right-4 bottom-24 z-40 w-72 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950 text-white">
        <ng-container *ngTemplateOutlet="adCard; context: { ad: rightAd(), position: 'right' }" />
      </aside>
    }

    @if (mobileAd()) {
      <aside class="lg:hidden fixed inset-x-3 bottom-3 z-50 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950 text-white">
        <div class="flex items-stretch">
          <img [src]="mobileAd()!.image" alt="" class="w-24 sm:w-32 object-cover" />
          <div class="flex-1 p-4 pr-11">
            <span class="text-[10px] font-bold uppercase tracking-wider text-amber-300">
              Random {{ mobileAd()!.kind }}
            </span>
            <h2 class="font-display text-base font-bold leading-tight mt-1">
              {{ mobileAd()!.name }}
            </h2>
            <p class="text-slate-300 text-xs leading-snug mt-1 line-clamp-2">
              {{ mobileAd()!.description }}
            </p>
            @if (mobileAd()!.external) {
              <a [href]="mobileAd()!.url" target="_blank" rel="noopener noreferrer" class="inline-block mt-2 text-xs font-semibold text-amber-300 hover:text-amber-200">
                Visit {{ mobileAd()!.kind }} →
              </a>
            } @else {
              <a [routerLink]="mobileAd()!.url" class="inline-block mt-2 text-xs font-semibold text-amber-300 hover:text-amber-200">
                Explore {{ mobileAd()!.kind }} →
              </a>
            }
          </div>
          <button
            type="button"
            (click)="closeMobile()"
            class="absolute top-2 right-2 w-7 h-7 rounded-full bg-slate-950/80 text-white hover:bg-slate-950"
            aria-label="Close mobile ad"
          >
            ×
          </button>
        </div>
      </aside>
    }

    <ng-template #adCard let-ad="ad" let-position="position">
      <div class="relative">
        <img [src]="ad.image" alt="" class="w-full h-28 object-cover" />
        <button
          type="button"
          (click)="close(position)"
          class="absolute top-2 right-2 w-7 h-7 rounded-full bg-slate-950/80 text-white hover:bg-slate-950"
          [attr.aria-label]="'Close ' + position + ' ad'"
        >
          ×
        </button>
        <span class="absolute left-3 bottom-2 px-2 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-bold uppercase tracking-wider">
          Random {{ ad.kind }}
        </span>
      </div>
      <div class="p-4">
        <h2 class="font-display text-lg font-bold leading-tight">{{ ad.name }}</h2>
        <p class="text-slate-300 text-xs leading-relaxed mt-2">{{ ad.description }}</p>
        @if (ad.external) {
          <a [href]="ad.url" target="_blank" rel="noopener noreferrer" class="inline-block mt-4 text-xs font-semibold text-amber-300 hover:text-amber-200">
            Visit {{ ad.kind }} →
          </a>
        } @else {
          <a [routerLink]="ad.url" class="inline-block mt-4 text-xs font-semibold text-amber-300 hover:text-amber-200">
            Explore {{ ad.kind }} →
          </a>
        }
      </div>
    </ng-template>
  `
})
export class FloatingAdComponent implements OnInit, OnDestroy {
  private readonly creativeImages = [
    'assets/ads/ad-creative-1.png',
    'assets/ads/ad-creative-2.png',
    'assets/ads/ad-creative-3.png'
  ];

  private readonly ads: FloatingAd[] = [
    ...PRODUCT_OFFERS.map((product, index) => ({
      kind: 'Product' as const,
      name: product.name,
      url: product.url,
      external: product.external,
      description: product.external
        ? 'Open this live BlindMonk product and explore its current capabilities.'
        : 'Explore this BlindMonk product in our software portfolio.',
      image: this.creativeImages[index % this.creativeImages.length]
    })),
    ...SERVICE_OFFERS.map((service, index) => ({
      kind: 'Service' as const,
      name: service.name,
      url: `/software/services/${service.slug}`,
      external: false,
      description: 'Read the service architecture, deliverables, use cases, and FAQs.',
      image: this.creativeImages[index % this.creativeImages.length]
    }))
  ];

  leftAd = signal<FloatingAd | null>(null);
  rightAd = signal<FloatingAd | null>(null);
  mobileAd = signal<FloatingAd | null>(null);
  private intervalId?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.rotateAds();
    this.mobileAd.set(this.pickRandomAd());
    this.intervalId = setInterval(() => this.rotateAds(), 20_000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  close(position: 'left' | 'right'): void {
    if (position === 'left') {
      this.leftAd.set(null);
    } else {
      this.rightAd.set(null);
    }
  }

  closeMobile(): void {
    this.mobileAd.set(null);
  }

  private rotateAds(): void {
    const left = this.pickRandomAd();
    let right = this.pickRandomAd();
    while (right.name === left.name && right.kind === left.kind) {
      right = this.pickRandomAd();
    }
    this.leftAd.set(left);
    this.rightAd.set(right);
  }

  private pickRandomAd(): FloatingAd {
    return this.ads[Math.floor(Math.random() * this.ads.length)];
  }
}
