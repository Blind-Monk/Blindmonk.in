export interface ProductOffer {
  name: string;
  url: string;
  external: boolean;
}

export interface ServiceOffer {
  name: string;
  slug: string;
}

export const PRODUCT_OFFERS: ProductOffer[] = [
  { name: 'JobHunter', url: 'https://jobhunter.blindmonk.in/', external: true },
  { name: 'Project Woof', url: 'https://woof.blindmonk.in/', external: true },
  { name: 'Minimi', url: 'https://minime.blindmonk.in/', external: true },
  { name: 'WiseWords', url: '/software/products', external: false },
  { name: 'Minrok', url: '/software/products', external: false },
  { name: 'Wisdom', url: '/software/products', external: false },
  { name: 'Mumble', url: '/software/products', external: false }
];

export const SERVICE_OFFERS: ServiceOffer[] = [
  { name: 'Web App Development', slug: 'web-app-development' },
  { name: 'Mobile App Development', slug: 'mobile-app-development' },
  { name: 'API & Backend Engineering', slug: 'api-backend-engineering' },
  { name: 'Full-stack SaaS Development', slug: 'fullstack-saas-development' },
  { name: 'AI as a Service', slug: 'ai-as-a-service' },
  { name: 'Custom AI & LLM Integrations', slug: 'custom-ai-integrations' },
  { name: 'Cloud Hosting & Deployment', slug: 'cloud-hosting-deployment' },
  { name: 'Domain & DNS Management', slug: 'domain-dns-management' },
  { name: 'Business Email Hosting', slug: 'business-email-hosting' },
  { name: 'VPS & Dedicated Servers', slug: 'vps-dedicated-servers' },
  { name: 'CI/CD Automated Pipelines', slug: 'cicd-setup' },
  { name: 'Teaching Modern Tech Stacks', slug: 'teaching-new-tech' },
  { name: 'Cybersecurity Training', slug: 'cybersecurity-training' },
  { name: 'Ethical Hacking Workshops', slug: 'ethical-hacking-workshops' },
  { name: 'Security Audits & Penetration Testing', slug: 'security-audits-pentesting' },
  { name: 'Architecture & Scaling Reviews', slug: 'architecture-reviews' },
  { name: 'Product & GTM Strategy', slug: 'product-strategy' },
  { name: 'Technical Due Diligence', slug: 'technical-due-diligence' },
  { name: 'Technology Stack & Software Quote Consultation', slug: 'tech-stack-quote-consultation' },
  { name: 'SAST as a Service', slug: 'sast-automation' },
  { name: 'DAST as a Service', slug: 'dast-automation' },
  { name: 'SCA as a Service', slug: 'sca-automation' },
  { name: 'AIST & AI Security Testing', slug: 'aist-automation' },
  { name: 'System Admin Automation', slug: 'system-admin-automation' },
  { name: 'Custom RAG, Fine-Tuning & Chatbots', slug: 'custom-rag-fine-tuning-chatbots' },
  { name: 'AI Calling Agent Automation', slug: 'calling-agent-automation' },
  { name: 'OSINT Tools & API as a Service', slug: 'osint-api-automation' },
  { name: 'Hiring Services & Custom Interviews', slug: 'hiring-services' },
  { name: 'Performance Marketing & Ads', slug: 'performance-marketing-ads' }
];
