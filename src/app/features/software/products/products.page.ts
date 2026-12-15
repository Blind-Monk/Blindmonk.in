import { Component, inject, OnInit } from '@angular/core';
import { ProductCardComponent } from '../../../shared/product-card/product-card.component';
import { SectionTitleComponent } from '../../../shared/section-title/section-title.component';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-products-page',
  standalone: true,
  imports: [ProductCardComponent, SectionTitleComponent],
  template: `
    <section class="max-w-6xl mx-auto px-6 py-20">
      <app-section-title
        headingLevel="h1"
        badge="Software Suite"
        title="Software Products"
        subtitle="Tools we're building to empower developers, businesses, and security teams."
      />

      <div class="grid md:grid-cols-2 gap-6 mt-16">
        <app-product-card
          icon="🧰"
          title="Minimi"
          description="A collection of 100+ free, fast, client-side developer, PDF, image, audio/video, security, data, design, network, and productivity tools."
          link="https://minime.blindmonk.in/"
          [external]="true"
          [tags]="['100+ Tools', 'Developer Utilities', 'PDF & Media', 'Security']"
        />
        <app-product-card
          icon="🐾"
          title="Project Woof"
          description="A live media channel for latest business news, technology news, security updates, and BlindMonk advertising."
          link="https://woof.blindmonk.in/"
          [external]="true"
          [tags]="['Business News', 'Tech News', 'Security Updates', 'Media & Ads']"
        />
        <app-product-card
          icon="💼"
          title="JobHunter"
          description="Live job discovery with 43 current opportunities, private listings, and custom hiring support."
          link="https://jobhunter.blindmonk.in/"
          [external]="true"
          [tags]="['Live Jobs', 'Hiring', 'Job Discovery']"
        />
        <app-product-card
          icon="🧠"
          title="WiseWords"
          description="AI proxy and content intelligence layer for smarter workflows."
          [comingSoon]="true"
          link="/contact"
          [tags]="['AI Proxy', 'Content Intel', 'LLMs']"
        />
        <app-product-card
          icon="💳"
          title="Minrok"
          description="Payment proxy for unified checkout across platforms."
          [comingSoon]="true"
          link="/contact"
          [tags]="['Payment Proxy', 'Checkout', 'FinTech']"
        />
        <app-product-card
          icon="🔍"
          title="Wisdom"
          description="All-in-one OSINT tool for security researchers and analysts."
          [comingSoon]="true"
          link="/contact"
          [tags]="['OSINT', 'Cybersecurity', 'Threat Intel']"
        />
        <app-product-card
          icon="🔐"
          title="Mumble"
          description="Encrypted sharing for sensitive secrets and media. Send secrets through one-time links or reusable links for long-term access, and share media through links that expire on your schedule."
          [comingSoon]="true"
          link="/contact"
          [tags]="['Encrypted Sharing', 'One-Time & Persistent', 'Expiring Media Links']"
        />
      </div>

      <section class="mt-20 rounded-3xl bg-slate-950 text-white p-8 md:p-12">
        <div class="max-w-3xl">
          <span class="text-xs font-semibold uppercase tracking-wider text-amber-300">Hiring Services</span>
          <h2 class="font-display text-3xl md:text-4xl font-bold mt-3">Hire Smarter. Screen Faster. Earn While You Refer.</h2>
          <p class="text-slate-300 leading-relaxed mt-4">
            Whether you need visibility for an urgent role or a complete end-to-end hiring pipeline with custom-question interviews, BlindMonk handles the heavy lifting.
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-5 mt-10">
          <div class="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <div class="text-amber-300 text-sm font-semibold">INR 1,000 • 10 Days</div>
            <h3 class="font-display text-xl font-bold mt-3">Private Job Listing — Fast & Direct</h3>
            <p class="text-slate-300 text-sm leading-relaxed mt-3">
              Post a private listing for INR 1,000 for 10 days and reach serious, vetted candidates—with distribution across our WhatsApp Channel and LinkedIn page.
            </p>
            <a href="https://wa.me/918098905135" target="_blank" rel="noopener noreferrer" class="inline-block mt-5 text-sm font-semibold text-amber-300 hover:text-amber-200">
              WhatsApp +91 80989 05135 →
            </a>
          </div>
          <div class="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <div class="text-amber-300 text-sm font-semibold">20% of Annual Salary</div>
            <h3 class="font-display text-xl font-bold mt-3">End-to-End Hiring & Custom Interviews</h3>
            <p class="text-slate-300 text-sm leading-relaxed mt-3">
              From sourcing to custom-question interviews, receive a curated shortlist matched to your exact role and tech stack.
            </p>
            <ul class="text-slate-300 text-sm space-y-2 mt-4">
              <li>• Role-specific custom interview questions</li>
              <li>• Candidate screening and technical/fit evaluation</li>
              <li>• Curated shortlist ready for final review</li>
            </ul>
          </div>
          <div class="rounded-2xl border border-slate-700 bg-slate-900 p-6">
            <div class="text-amber-300 text-sm font-semibold">Shared Placement Commission</div>
            <h3 class="font-display text-xl font-bold mt-3">Get Paid for Referrals</h3>
            <p class="text-slate-300 text-sm leading-relaxed mt-3">
              Refer candidates we connect you with. If a referral results in a hire, you unlock your own company referral bonus and both parties receive an agreed share of the placement commission.
            </p>
            <div class="flex flex-col gap-2 mt-5">
              <a href="https://whatsapp.com/channel/0029Vb9ILzDHwXbAV6EAsw1K" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-amber-300 hover:text-amber-200">WhatsApp Channel →</a>
              <a href="https://www.linkedin.com/showcase/jobhunterbyblindmonk-in/" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-amber-300 hover:text-amber-200">LinkedIn Page →</a>
            </div>
          </div>
        </div>
      </section>
    </section>
  `
})
export class ProductsPage implements OnInit {
  private seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.updateMetaTags({
      title: 'Software Products — JobHunter, Project Woof, Minimi, WiseWords, Minrok, Wisdom & Mumble',
      description: 'BlindMonk software products: JobHunter live jobs and hiring services, Project Woof business and technology media, Minimi 100+ free online tools, WiseWords AI proxy, Minrok payment proxy, Wisdom OSINT, and Mumble encrypted sharing.',
      canonicalUrl: '/software/products',
      keywords: 'JobHunter, live jobs Chennai, hiring services, Project Woof, business news, technology news, security updates, media channel, advertising, Minimi, online developer tools, PDF tools, image tools, security tools, BlindMonk products'
    });
  }
}
