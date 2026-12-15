import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ServiceAdAsset, ServiceAdService } from '../../core/services/service-ad.service';

@Component({
  selector: 'app-floating-ad',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  template: `
    @if (firstVisitAd()) {
      <aside class="fixed inset-x-3 bottom-3 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 lg:w-[760px] z-[60] rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950 text-white">
        <div class="grid sm:grid-cols-[220px_1fr]">
          <div class="h-36 sm:h-full bg-black">
            @if (firstVisitAd()!.type === 'image') {
              <a [href]="firstVisitAd()!.url" target="_blank" rel="noopener noreferrer" class="block w-full h-full">
                <img [src]="firstVisitAd()!.url" [alt]="firstVisitAd()!.title" class="w-full h-full object-cover" />
              </a>
            } @else {
              <a [routerLink]="firstVisitAd()!.targetUrl" class="block w-full h-full">
                <video [src]="firstVisitAd()!.url" muted autoplay loop playsinline class="w-full h-full object-cover">
                  Your browser does not support the video tag.
                </video>
              </a>
            }
          </div>
          <div class="p-5 pr-12">
            <span class="text-[10px] font-bold uppercase tracking-wider text-amber-300">First-Visit Campaign</span>
            <h2 class="font-display text-xl font-bold leading-tight mt-1">{{ firstVisitAd()!.title }}</h2>
            <p class="text-slate-300 text-xs leading-relaxed mt-2">
              Randomly selected from BlindMonk's latest visual and video campaigns.
            </p>
            <a [routerLink]="['/ads', firstVisitAd()!.slug]" class="inline-block mt-4 text-sm font-semibold text-amber-300 hover:text-amber-200">
              View Campaign Page →
            </a>
          </div>
          <button
            type="button"
            (click)="closeFirstVisit()"
            class="absolute top-2 right-2 w-8 h-8 rounded-full bg-slate-950/80 text-white hover:bg-slate-950"
            aria-label="Close first-visit campaign"
          >
            ×
          </button>
        </div>
      </aside>
    }

    @if (leftAd()) {
      <aside class="hidden xl:block fixed left-4 bottom-24 z-40 w-[420px] rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950 text-white">
        <ng-container *ngTemplateOutlet="adCard; context: { ad: leftAd(), position: 'left' }" />
      </aside>
    }

    @if (rightAd()) {
      <aside class="hidden xl:block fixed right-4 bottom-24 z-40 w-[420px] rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950 text-white">
        <ng-container *ngTemplateOutlet="adCard; context: { ad: rightAd(), position: 'right' }" />
      </aside>
    }

    @if (mobileAd()) {
      <aside class="lg:hidden fixed inset-x-3 bottom-3 z-50 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 bg-slate-950 text-white">
        <div class="flex items-stretch">
          @if (mobileAd()!.type === 'image') {
            <a [href]="mobileAd()!.url" target="_blank" rel="noopener noreferrer" class="w-28 sm:w-36 shrink-0">
              <img [src]="mobileAd()!.url" [alt]="mobileAd()!.title" class="w-full h-full object-cover" />
            </a>
          } @else {
            <a [routerLink]="mobileAd()!.targetUrl" class="w-28 sm:w-36 shrink-0">
              <video [src]="mobileAd()!.url" muted autoplay loop playsinline class="w-full h-full object-cover">
                Your browser does not support the video tag.
              </video>
            </a>
          }
          <div class="flex-1 p-4 pr-11">
            <span class="text-[10px] font-bold uppercase tracking-wider text-amber-300">
              Random Campaign
            </span>
            <h2 class="font-display text-base font-bold leading-tight mt-1">
              {{ mobileAd()!.title }}
            </h2>
            <p class="text-slate-300 text-xs leading-snug mt-1 line-clamp-2">
              View this BlindMonk {{ mobileAd()!.type === 'video' ? 'video' : 'visual' }} campaign.
            </p>
            <a [routerLink]="['/ads', mobileAd()!.slug]" class="inline-block mt-2 text-xs font-semibold text-amber-300 hover:text-amber-200">
              View Campaign →
            </a>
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
        @if (ad.type === 'image') {
          <a [href]="ad.url" target="_blank" rel="noopener noreferrer" class="block">
            <img [src]="ad.url" [alt]="ad.title" class="w-full h-56 object-cover" />
          </a>
        } @else {
          <a [routerLink]="ad.targetUrl" class="block">
            <video [src]="ad.url" muted autoplay loop playsinline class="w-full h-56 object-cover">
              Your browser does not support the video tag.
            </video>
          </a>
        }
        <button
          type="button"
          (click)="close(position)"
          class="absolute top-2 right-2 w-7 h-7 rounded-full bg-slate-950/80 text-white hover:bg-slate-950"
          [attr.aria-label]="'Close ' + position + ' ad'"
        >
          ×
        </button>
        <span class="absolute left-3 bottom-2 px-2 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-bold uppercase tracking-wider">
          Random Campaign
        </span>
      </div>
      <div class="p-4">
        <h2 class="font-display text-lg font-bold leading-tight">{{ ad.title }}</h2>
        <p class="text-slate-300 text-xs leading-relaxed mt-2">
          View this BlindMonk {{ ad.type === 'video' ? 'video' : 'visual' }} campaign.
        </p>
        <a [routerLink]="['/ads', ad.slug]" class="inline-block mt-4 text-xs font-semibold text-amber-300 hover:text-amber-200">
          View Campaign →
        </a>
      </div>
    </ng-template>
  `
})
export class FloatingAdComponent implements OnInit, OnDestroy {
  private serviceAdService = inject(ServiceAdService);
  private readonly firstVisitKey = 'blindmonk-first-visit-ad-shown';

  leftAd = signal<ServiceAdAsset | null>(null);
  rightAd = signal<ServiceAdAsset | null>(null);
  mobileAd = signal<ServiceAdAsset | null>(null);
  firstVisitAd = signal<ServiceAdAsset | null>(null);
  private mediaAds: ServiceAdAsset[] = [];
  private intervalId?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.serviceAdService.loadManifest().subscribe({
      next: assets => {
        this.mediaAds = assets;
        this.rotateAds();
        this.mobileAd.set(this.pickRandomMediaAd());
        this.showFirstVisitAd();
      },
      error: error => {
        console.error('Unable to load BlindMonk campaign assets.', error);
      }
    });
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

  closeFirstVisit(): void {
    this.firstVisitAd.set(null);
  }

  private showFirstVisitAd(): void {
    if (typeof window === 'undefined' || window.localStorage.getItem(this.firstVisitKey)) {
      return;
    }

    const ad = this.pickRandomMediaAd();
    if (!ad) {
      return;
    }

    this.firstVisitAd.set(ad);
    this.mobileAd.set(null);
    window.localStorage.setItem(this.firstVisitKey, 'true');
  }

  private rotateAds(): void {
    const left = this.pickRandomMediaAd();
    if (!left) {
      return;
    }

    let right = this.pickRandomMediaAd();
    while (right && right.slug === left.slug) {
      right = this.pickRandomMediaAd();
    }
    this.leftAd.set(left);
    this.rightAd.set(right);
  }

  private pickRandomMediaAd(): ServiceAdAsset | null {
    if (this.mediaAds.length === 0) {
      return null;
    }
    return this.mediaAds[Math.floor(Math.random() * this.mediaAds.length)];
  }
}
