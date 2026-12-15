import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { ServiceAdAsset, ServiceAdService } from '../../core/services/service-ad.service';

@Component({
  selector: 'app-ad-detail-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="max-w-6xl mx-auto px-6 py-16 md:py-20">
      @if (loading()) {
        <div class="rounded-2xl border border-border bg-surface p-10 text-center text-muted">
          Loading campaign...
        </div>
      } @else if (error()) {
        <div class="rounded-2xl border border-red-200 bg-red-50 p-10 text-center">
          <h1 class="font-display text-2xl font-bold text-red-900">Campaign Not Found</h1>
          <p class="text-red-700 mt-3">{{ error() }}</p>
          <a routerLink="/software/services" class="inline-block mt-6 text-sm font-semibold text-amber-700">
            Browse BlindMonk Services →
          </a>
        </div>
      } @else if (asset()) {
        <div class="text-xs text-muted mb-5">
          <a routerLink="/" class="hover:text-amber-600">Home</a>
          <span class="mx-2">/</span>
          <span>Campaign</span>
        </div>

        <div class="grid lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-8 rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 shadow-xl">
            @if (asset()!.type === 'image') {
              <img [src]="asset()!.url" [alt]="asset()!.title" class="w-full h-auto object-contain" />
            } @else {
              <video [src]="asset()!.url" controls playsinline preload="metadata" class="w-full h-auto bg-black">
                Your browser does not support the video tag.
              </video>
            }
          </div>

          <div class="lg:col-span-4 rounded-3xl border border-border bg-white p-7">
            <span class="text-xs font-semibold uppercase tracking-wider text-amber-700">BlindMonk Campaign</span>
            <h1 class="font-display text-3xl font-bold text-primary mt-3">{{ asset()!.title }}</h1>
            <p class="text-slate-600 text-sm leading-relaxed mt-4">
              A BlindMonk {{ asset()!.type === 'video' ? 'video' : 'visual' }} campaign for custom software, AI, security, automation, and deep-tech services.
            </p>
            <div class="mt-6 pt-5 border-t border-border flex flex-col gap-3">
              <a routerLink="/software/services" class="px-5 py-3 rounded-full bg-primary text-white text-center text-sm font-semibold hover:bg-slate-800 transition">
                Explore Services
              </a>
              <a routerLink="/software/products" class="px-5 py-3 rounded-full border border-border text-primary text-center text-sm font-semibold hover:border-amber-400 transition">
                Explore Products
              </a>
              <a routerLink="/contact" class="px-5 py-3 rounded-full bg-amber-500 text-slate-950 text-center text-sm font-bold hover:bg-amber-400 transition">
                Discuss a Project
              </a>
            </div>
          </div>
        </div>
      }
    </section>
  `
})
export class AdDetailPage implements OnInit {
  private route = inject(ActivatedRoute);
  private serviceAdService = inject(ServiceAdService);
  private seo = inject(SeoService);

  asset = signal<ServiceAdAsset | null>(null);
  loading = signal(true);
  error = signal('');

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug') || '';
      this.loadAsset(slug);
    });
  }

  private loadAsset(slug: string): void {
    this.loading.set(true);
    this.asset.set(null);
    this.error.set('');

    this.serviceAdService.loadManifest().subscribe({
      next: assets => {
        const asset = assets.find(item => item.slug === slug);
        if (!asset) {
          this.error.set('The requested campaign could not be found.');
          this.loading.set(false);
          return;
        }

        this.asset.set(asset);
        this.loading.set(false);
        this.seo.updateMetaTags({
          title: asset.title,
          description: `View the BlindMonk ${asset.type === 'video' ? 'video' : 'visual'} campaign "${asset.title}" for software, AI, security, automation, and deep-tech services.`,
          keywords: `${asset.title}, BlindMonk campaign, software services, AI automation, cybersecurity, deep tech`,
          canonicalUrl: `/ads/${asset.slug}`,
          ogType: 'article',
          ogImage: asset.type === 'image'
            ? `https://blindmonk.in${asset.url}`
            : 'https://blindmonk.in/assets/logos/blind-monk-logo.png',
          structuredData: {
            '@context': 'https://schema.org',
            '@type': asset.type === 'video' ? 'VideoObject' : 'ImageObject',
            name: asset.title,
            description: `BlindMonk ${asset.type === 'video' ? 'video' : 'visual'} campaign for software, AI, security, automation, and deep-tech services.`,
            url: `https://blindmonk.in/ads/${asset.slug}`,
            contentUrl: `https://blindmonk.in${asset.url}`,
            thumbnailUrl: 'https://blindmonk.in/assets/logos/blind-monk-logo.png'
          }
        });
      },
      error: () => {
        this.error.set('Campaign assets could not be loaded. Please try again.');
        this.loading.set(false);
      }
    });
  }
}
